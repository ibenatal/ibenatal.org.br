import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { SectionContainer } from '../layout/Container';
import { Button } from '../ui/button';
import { SectionDescription, SectionTitle } from './HomeTypography';

export interface LiveTransmission {
  id: string;
  title: string;
  videoId: string;
  publishedAt: string;
}

// Function to get YouTube thumbnail URL from video ID
// Available qualities:
// maxresdefault.jpg (1920x1080)
// sddefault.jpg (640x480)
// hqdefault.jpg (480x360)
// mqdefault.jpg (320x180)
// default.jpg (120x90)
export function getYouTubeThumbnail(
  videoId: string,
  quality: 'max' | 'sd' | 'hq' | 'mq' | 'default' = 'max',
) {
  const qualityMap = {
    max: 'maxresdefault',
    sd: 'sddefault',
    hq: 'hqdefault',
    mq: 'mqdefault',
    default: 'default',
  };
  return `https://img.youtube.com/vi/${videoId}/${qualityMap[quality]}.jpg`;
}

export function getYouTubeVideoUrl(videoId: string) {
  return `https://www.youtube.com/watch?v=${videoId}`;
}

// This would typically come from an API or CMS
export const MOCK_TRANSMISSIONS: LiveTransmission[] = [
  {
    id: '2',
    title: 'Culto de Domingo',
    videoId: '24B-oRQwwfg',
    publishedAt: '2025-07-28',
  },
  {
    id: '3',
    title: 'Culto de Domingo',
    videoId: 'IHhFgFXJQDY',
    publishedAt: '2025-07-20',
  },
  {
    id: '4',
    title: 'Culto de Domingo',
    videoId: 'nIQsOfelZyA',
    publishedAt: '2025-08-18',
  },
  {
    id: '5',
    title: 'Culto de Domingo',
    videoId: 'N6BPaytgUnU',
    publishedAt: '2025-08-24',
  },
  {
    id: '6',
    title: 'Culto de Domingo',
    videoId: 'hwY9Xb27Af8',
    publishedAt: '2025-08-31',
  },
  {
    id: '7',
    title: 'Culto de Domingo',
    videoId: 'JTgJMbWo6e8',
    publishedAt: '2025-09-07',
  },
  {
    id: '8',
    title: 'Culto de Domingo',
    videoId: 'GbwhbMLh0kQ',
    publishedAt: '2025-09-14',
  },
  {
    id: '9',
    title: 'Culto de Domingo',
    videoId: '6DPozmQkygI',
    publishedAt: '2025-09-21',
  },
  {
    id: '10',
    title: 'Culto de Domingo',
    videoId: 'td4NWWTIWiM',
    publishedAt: '2025-09-28',
  },
  {
    id: '11',
    title: 'Culto de Domingo',
    videoId: '9Mblsfrl_2o',
    publishedAt: '2025-10-19',
  },
  {
    id: '12',
    title: 'Culto de Domingo',
    videoId: 'mb4glG9kjJQ',
    publishedAt: '2025-10-26',
  },
  {
    id: '14',
    title: 'Culto de Domingo',
    videoId: '9xsQima8y_c',
    publishedAt: '2025-11-02',
  },
  {
    id: '15',
    title: 'Culto de Domingo',
    videoId: 'q1GXVkeHpvo',
    publishedAt: '2025-11-02',
  },
  {
    id: '16',
    title: 'Aniversário IBE Natal',
    videoId: 'mPOekxVAZt0',
    publishedAt: '2025-11-23',
  },
  {
    id: '17',
    title: 'Culto de Celebração',
    videoId: 'BRhPdN_-weY',
    publishedAt: '2026-05-24',
  },
  {
    id: '18',
    title: 'Culto de Celebração',
    videoId: '5YLPJ-Ib-uc',
    publishedAt: '2026-05-31',
  },
  {
    id: '19',
    title: 'Culto de Celebração',
    videoId: 'Ass6AyDn0jA',
    publishedAt: '2026-06-07',
  },
  {
    id: '20',
    title: 'Culto de Celebração',
    videoId: 'GSHtK-tm98s',
    publishedAt: '2026-10-11',
  },
  {
    id: '21',
    title: 'Culto de Celebração',
    videoId: 'tsVQcwKYxDk',
    publishedAt: '2026-10-25',
  },
  {
    id: '22',
    title: 'Culto de Celebração',
    videoId: 'U7FM_4lcAv0',
    publishedAt: '2026-11-01',
  },
  {
    id: '23',
    title: 'Culto de Celebração',
    videoId: 'W18dIWhoG1Y',
    publishedAt: '2026-11-15',
  },
  {
    id: '24',
    title: 'Culto de Aniversário: 57 anos',
    videoId: 'Pl-Pnxcjsqk',
    publishedAt: '2026-11-22',
  },
  {
    id: '25',
    title: 'Culto de Celebração',
    videoId: 'tFF0P9S6RFQ',
    publishedAt: '2026-11-29',
  },
  {
    id: '26',
    title: 'Culto de Celebração',
    videoId: 'N_uFEd_dxVk',
    publishedAt: '2026-12-06',
  },
];

export const YOUTUBE_CHANNEL_STREAMS = 'https://www.youtube.com/c/@Ibenatal/streams';

function TransmissionCard({
  transmission,
  className,
}: {
  className?: string;
  transmission: LiveTransmission;
}) {
  const thumbnailUrl = getYouTubeThumbnail(transmission.videoId);
  const videoUrl = getYouTubeVideoUrl(transmission.videoId);

  const publishedAt = new Date(`${transmission.publishedAt}T00:00:00-03:00`).toLocaleDateString(
    'pt-BR',
  );

  return (
    <article className={cn('flex flex-col gap-4', className)}>
      <Link
        href={videoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative aspect-video w-full overflow-hidden rounded-lg"
      >
        <Image
          src={thumbnailUrl}
          alt={transmission.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw"
          className="object-cover transition-transform group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/10" />
      </Link>
      <div className="flex flex-col gap-2">
        <h3 className="line-clamp-2 font-semibold text-lg">
          {transmission.title} - {publishedAt}
        </h3>
      </div>
    </article>
  );
}

export default function LiveTransmissions() {
  const last3Transmissions = MOCK_TRANSMISSIONS.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  ).slice(0, 4);
  return (
    <section aria-label="Transmissões ao Vivo">
      <SectionContainer>
        <header className="flex flex-col gap-8">
          <SectionTitle title="Transmissões" />
          <SectionDescription description="Assista nossas últimas transmissões" />
        </header>

        <div className="flex flex-col gap-12">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {last3Transmissions.map((transmission, index) => (
              <TransmissionCard
                key={transmission.id}
                transmission={transmission}
                className={cn(
                  // 'w-full md:w-1/2 lg:w-1/3',
                  index === 3 && 'last-of-type:hidden sm:last-of-type:flex lg:last-of-type:hidden',
                )}
              />
            ))}
          </div>

          <div className="flex justify-center">
            <Button asChild variant="secondary" size="lg">
              <Link
                href={YOUTUBE_CHANNEL_STREAMS}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                Ver todas as transmissões
              </Link>
            </Button>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
