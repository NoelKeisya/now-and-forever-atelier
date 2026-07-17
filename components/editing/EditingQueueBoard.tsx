"use client";

import { useEffect, useState, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, Video as VideoIcon, Loader2, Wifi } from "lucide-react";
import { supabase } from "@/lib/supabase/client";
import type { EditingQueueItem } from "@/types/database";
import QueueCard from "./QueueCard";
import FilterBar from "./FilterBar";
import InvoiceSearch from "./InvoiceSearch";
import CompletedSection from "./CompletedSection";
import { filterEditingQueue, isCompleted } from "@/lib/editing/helpers";

export default function EditingQueueBoard() {
  const [items, setItems] = useState<EditingQueueItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isLive, setIsLive] = useState(false);
  const [jenisFilter, setJenisFilter] = useState("All");
  const [query, setQuery] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function init() {
      const { data } = await supabase
        .from("editing_queue")
        .select("*")
        .order("created_at", { ascending: true });

      if (isMounted) {
        setItems((data as EditingQueueItem[]) ?? []);
        setLoading(false);
      }
    }

    init();

    // Supabase Realtime — setiap perubahan admin (tambah/edit/hapus/progress)
    // langsung terpantul ke semua client yang sedang membuka halaman ini.
    const channel = supabase
      .channel("editing_queue-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "editing_queue" },
        (payload) => {
          setItems((prev) => {
            if (payload.eventType === "INSERT") {
              const newItem = payload.new as EditingQueueItem;
              if (prev.some((i) => i.id === newItem.id)) return prev;
              return [...prev, newItem].sort(
                (a, b) =>
                  new Date(a.created_at).getTime() -
                  new Date(b.created_at).getTime()
              );
            }
            if (payload.eventType === "UPDATE") {
              const updated = payload.new as EditingQueueItem;
              return prev.map((i) => (i.id === updated.id ? updated : i));
            }
            if (payload.eventType === "DELETE") {
              const deletedId = (payload.old as EditingQueueItem).id;
              return prev.filter((i) => i.id !== deletedId);
            }
            return prev;
          });
        }
      )
      .subscribe((status) => {
        if (status === "SUBSCRIBED") setIsLive(true);
      });

    return () => {
      isMounted = false;
      supabase.removeChannel(channel);
    };
  }, []);

  const handleJenisChange = useCallback((jenis: string) => setJenisFilter(jenis), []);
  const handleQueryChange = useCallback((q: string) => setQuery(q), []);

  const activeItems = useMemo(() => items.filter((i) => !isCompleted(i)), [items]);
  const completedItems = useMemo(() => items.filter(isCompleted), [items]);

  const filteredActive = useMemo(
    () => filterEditingQueue(activeItems, { jenis: jenisFilter, query }),
    [activeItems, jenisFilter, query]
  );

  const photoQueue = filteredActive.filter((i) => i.kategori === "photo");
  const videoQueue = filteredActive.filter((i) => i.kategori === "video");

  return (
    <div>
      <div className="flex items-center justify-center gap-2 mb-8">
        <span
          className={`h-2 w-2 rounded-full ${
            isLive ? "bg-status-available animate-pulse" : "bg-ink-muted"
          }`}
        />
        <span className="text-xs text-ink-muted inline-flex items-center gap-1.5">
          <Wifi size={12} /> {isLive ? "Live — update realtime" : "Menghubungkan..."}
        </span>
      </div>

      <InvoiceSearch items={items} />

      <div className="mt-10">
        <FilterBar
          activeJenis={jenisFilter}
          onJenisChange={handleJenisChange}
          query={query}
          onQueryChange={handleQueryChange}
        />
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center gap-3 py-24">
          <Loader2 className="animate-spin text-gold" size={32} />
          <p className="text-sm text-ink-secondary">Memuat antrean editing...</p>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* PHOTO EDITING */}
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold/10 text-gold">
                <Camera size={16} />
              </span>
              <h3 className="font-display text-xl text-ink">Photo Editing</h3>
              <span className="text-xs text-ink-muted">({photoQueue.length})</span>
            </div>

            <div className="space-y-4">
              <AnimatePresence mode="popLayout">
                {photoQueue.length > 0 ? (
                  photoQueue.map((item, i) => (
                    <QueueCard key={item.id} item={item} queueNumber={i + 1} />
                  ))
                ) : (
                  <p className="text-sm text-ink-muted py-10 text-center">
                    Tidak ada project foto yang cocok dengan filter ini.
                  </p>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* VIDEO EDITING */}
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold/10 text-gold">
                <VideoIcon size={16} />
              </span>
              <h3 className="font-display text-xl text-ink">Video Editing</h3>
              <span className="text-xs text-ink-muted">({videoQueue.length})</span>
            </div>

            <div className="space-y-4">
              <AnimatePresence mode="popLayout">
                {videoQueue.length > 0 ? (
                  videoQueue.map((item, i) => (
                    <QueueCard key={item.id} item={item} queueNumber={i + 1} />
                  ))
                ) : (
                  <p className="text-sm text-ink-muted py-10 text-center">
                    Tidak ada project video yang cocok dengan filter ini.
                  </p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      )}

      <CompletedSection items={completedItems} />
    </div>
  );
}
