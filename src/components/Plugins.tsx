import Section from '@/components/Section';
import WorkItem from '@/components/WorkItem';
import { PLUGINS } from '@/constants';

const Plugins = () => {
  return (
    <Section id="plugins" title="Live agent plugins" aside="All in Claude’s plugin directory">
      <div className="space-y-12">
        {PLUGINS.map((p) => (
          <WorkItem key={p.title} {...p} />
        ))}
      </div>
    </Section>
  );
};

export default Plugins;
