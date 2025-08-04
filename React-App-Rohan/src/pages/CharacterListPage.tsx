
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useSearch } from '@tanstack/react-router';
import { fetchCharacters } from '../services/api';
import { CharacterTable } from '../components/CharacterTable';

export const CharacterListPage = () => {
  const search = useSearch({ from: '/' });
  const page = Number(search.page || 1);

  const { data, refetch, isLoading, isError } = useQuery(['characters', page], () => fetchCharacters(page), {
    keepPreviousData: true,
  });

  if (isLoading) return <div>Loading...</div>;
  if (isError || !data) return <div>Error fetching characters.</div>;

  return (
    <div>
      <h1>Rick & Morty Characters (Page {page})</h1>
      <button onClick={() => refetch()}>Refresh</button>
      <CharacterTable characters={data.results} />
    </div>
  );
};
