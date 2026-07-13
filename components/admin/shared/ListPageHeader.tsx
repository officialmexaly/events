export function ListPageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
      <div>
        <h1 className="font-serif-display font-headline-lg text-headline-lg text-on-background">{title}</h1>
        <p className="mt-1 max-w-2xl font-body-sm text-body-sm text-on-surface-variant">{description}</p>
      </div>
      {action}
    </div>
  );
}
