"use client";
import useSWR from "swr";
import Image from "next/image";
import { apiURL } from "@/lib/api";

const fetcher = (url: string) => fetch(url).then((res) => res.json());
const nowPlayingURL = `${apiURL}/v3/music/now-playing`;

// dta32-site-backend: {data: {is_playing, track: {artist, title, album, artwork_url, link_url}}}
type Track = {
  artist: string;
  title: string;
  album?: string;
  artwork_url: string | null;
  link_url: string | null;
};

export default function NowPlaying() {
  const { data, error, isLoading } = useSWR(nowPlayingURL, fetcher);
  if (isLoading)
    return (
      <div className="hidden lg:block h-2/3 select-none w-[360px]">
        <div className="flex flex-row px-2 h-full w-full items-center gap-x-2 animate-pulse">
          <div className="bg-slate-700 h-10 w-10 rounded"></div>
          <div className="grid grid-rows-2 h-full gap-y-2">
            <div className="bg-slate-700 h-2 w-28 rounded self-end"></div>
            <div className="bg-slate-700 h-4 w-72 rounded"></div>
          </div>
        </div>
      </div>
    );
  if (error || !data) {
    console.log(error);
    return (
      <div className="hidden h-2/3 select-none w-[360px]">
        <div className="flex flex-row px-2 h-full w-full items-center gap-x-2 ">
          <div className="bg-slate-700 h-10 w-10 rounded"></div>
          <div className="grid grid-rows-2 h-full">
            <p className="text-gray-300 text-xs self-end">
              Music listening activity
            </p>
            <p className="truncate w-full text-sm">Error fetching data</p>
          </div>
        </div>
      </div>
    );
  }
  const track: Track | null = data.data?.is_playing ? data.data.track : null;
  const isPlaying = track !== null;
  const link =
    track?.link_url ??
    (track
      ? `https://music.apple.com/id/search?term=${encodeURIComponent(`${track.artist} ${track.title}`)}`
      : "");
  return (
    <a
      href={
        isPlaying ? link : "https://open.spotify.com/user/t56tgotgnyyhud9rkhvbabz7a"
      }
      target="_blank"
      rel="noreferrer noopener"
      className={`hidden ${isPlaying && "md:block"} h-2/3 select-none min-w-[240px] max-w-[360px]`}
    >
      <div className="group relative h-full w-full">
        <div className="flex flex-row px-2 h-full w-full items-center gap-x-2 group-hover:brightness-[0.25] duration-300">
          <div>
            {track?.artwork_url && (
              <Image
                src={track.artwork_url}
                alt={`${track.title} album art`}
                width={40}
                height={40}
                className="min-w-[40px]"
                unoptimized={true}
              />
            )}
          </div>
          <div className="grid grid-rows-2 h-full">
            <p className="text-gray-300 text-xs self-end">
              Currently listening to
            </p>
            <p className="truncate w-full text-white text-sm">
              {track ? `${track.artist} - ${track.title}` : "Offline"}
            </p>
          </div>
        </div>
        <div className="flex opacity-0 group-hover:opacity-100 absolute inset-0 h-full w-full duration-300">
          <p className="my-auto mx-auto text-center py-1 px-2 text-sky-300 after:content-['_↗']">
            See more
          </p>
        </div>
      </div>
    </a>
  );
}
