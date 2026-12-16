// The technologies from my list that a listing mentions (job_scores.technologies).
export function JobTags({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <span key={tag} className="rounded-md bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">
          {tag}
        </span>
      ))}
    </div>
  );
}
