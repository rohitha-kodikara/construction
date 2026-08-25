import React from 'react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import ProjectCard from '../ui/ProjectCard';
import { projects } from '@/data/projects';

const Projects = () => {
  return (
    <section id="projects" className="py-24 md:py-32 bg-ink-50">
      <Container>
        <SectionHeading
          subtitle="Our Work"
          title="Recent Projects Showcase"
          align="center"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Projects;
