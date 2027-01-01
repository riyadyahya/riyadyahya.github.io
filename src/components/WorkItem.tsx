type WorkItemProps = {
  company: string;
  title: string;
  body: string;
  stack: string[];
  link?: { href: string; label: string };
};

const WorkItem = ({ company, title, body, stack, link }: WorkItemProps) => (
  <article className="grid gap-2 sm:grid-cols-[200px_1fr] sm:gap-8">
    <p className="text-[14px] text-neutral-600 sm:pt-1">{company}</p>
    <div className="max-w-[62ch]">
      <h3 className="text-[19px] sm:text-[21px] leading-[1.3] font-semibold tracking-tight text-neutral-950 mb-2">
        {title}
      </h3>
      <p className="text-[15px] leading-[1.65] text-neutral-700">{body}</p>
      <ul aria-label="Stack" className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-neutral-600">
        {stack.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      {link && (
        <p className="mt-3 text-[14px]">
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-accent underline decoration-accent/30 underline-offset-4 hover:text-accent-strong hover:decoration-accent-strong"
          >
            {link.label}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      )}
    </div>
  </article>
);

export default WorkItem;
