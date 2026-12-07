import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { UniverseProvider } from '../context/UniverseContext';
import { RelationshipCounterCard } from '../components/RelationshipCounterCard';
import { GiftOpeningExperience } from '../components/GiftOpeningExperience';

afterEach(() => {
  cleanup();
});

describe('Component behavior & graceful fallbacks', () => {
  it('hides RelationshipCounterCard when relationshipStartDate is null', () => {
    const { container } = render(
      <MemoryRouter>
        <UniverseProvider>
          <RelationshipCounterCard />
        </UniverseProvider>
      </MemoryRouter>,
    );
    expect(container.firstChild).toBeNull();
  });

  it('renders GiftOpeningExperience headline and action buttons', () => {
    render(
      <MemoryRouter>
        <UniverseProvider>
          <GiftOpeningExperience />
        </UniverseProvider>
      </MemoryRouter>,
    );

    expect(screen.getByText(/A little universe, made just for you\./i)).toBeInTheDocument();
    expect(screen.getByText(/Open Your Gift/i)).toBeInTheDocument();
    expect(screen.getByText(/Skip Animation/i)).toBeInTheDocument();
  });
});
