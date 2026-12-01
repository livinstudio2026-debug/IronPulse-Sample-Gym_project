import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { services, getServiceBySlug } from '@/data/services';
import ServiceContent from '@/components/services/ServiceContent';
import PremiumHero from '@/components/services/PremiumHero';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: 'Service Not Found | Iron Pulse',
    };
  }

  return {
    title: `${service.title} | Iron Pulse Fitness`,
    description: service.shortDescription,
    keywords: ['fitness', 'gym', service.title.toLowerCase(), 'Iron Pulse'],
  };
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <main className="relative min-h-screen bg-primary-black">
      <PremiumHero
        title={service.title}
        subtitle={service.subtitle}
        imageUrl={service.heroImage}
      />
      <ServiceContent service={service} />
    </main>
  );
}