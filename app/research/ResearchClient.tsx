import { publications } from "@/data/research";

export function ResearchClient() {
  return (
    <div className="container mx-auto px-6 py-24">
      <div className="max-w-3xl mb-12">
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">Research & Publications</h1>
        <p className="text-secondary text-lg leading-relaxed">Published work and applied research interests in speech AI, medical image segmentation, and machine learning evaluation.</p>
      </div>
      <div className="space-y-6">
        {publications.map((publication) => (
          <article key={publication.id} className="rounded-xl border border-border bg-card p-6 sm:p-8">
            <p className="text-xs font-mono text-accent mb-3">{publication.venue} · {publication.year}</p>
            <h2 className="text-xl sm:text-2xl font-heading font-semibold text-foreground mb-3">{publication.title}</h2>
            <p className="text-secondary leading-relaxed mb-5">{publication.abstract}</p>
            <div className="flex flex-wrap gap-4 text-sm">
              <a href={publication.link} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">Read publication / DOI</a>
              <a href="https://github.com/ShreyanshShakya/EmotionRecognition" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">Project repository</a>
              <a href="/projects/speech-emotion-recognition/" className="text-accent hover:underline">Project case study</a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
