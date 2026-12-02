interface HowToStep {
  name: string;
  text: string;
  image?: string;
}

interface HowToSchemaProps {
  name: string;
  description: string;
  steps: HowToStep[];
  totalTime?: string; // ISO 8601 duration e.g. "PT2M"
  estimatedCost?: string;
  tool?: string;
  inLanguage?: string;
}

export default function HowToSchema({
  name,
  description,
  steps,
  totalTime,
  estimatedCost = '0',
  tool = 'Web Browser',
  inLanguage,
}: HowToSchemaProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name,
    description,
    ...(inLanguage ? { inLanguage } : {}),
    totalTime,
    estimatedCost: {
      '@type': 'MonetaryAmount',
      currency: 'USD',
      value: estimatedCost,
    },
    tool: [
      {
        '@type': 'HowToTool',
        name: tool,
      },
    ],
    step: steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.name,
      text: step.text,
      ...(step.image ? { image: step.image } : {}),
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
