import Section from '@/components/Section';
import WorkItem from '@/components/WorkItem';
import { RESULTS } from '@/constants';

const Results = () => {
  return (
    <Section id="results" title="Selected results">
      <div className="space-y-12">
        {RESULTS.map((r) => (
          <WorkItem key={r.title} {...r} />
        ))}
      </div>
    </Section>
  );
};

export default Results;
