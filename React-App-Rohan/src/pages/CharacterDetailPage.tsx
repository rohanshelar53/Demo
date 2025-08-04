
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchCharacterById } from '../services/api';
import { useParams } from '@tanstack/react-router';

export const CharacterDetailPage = () => {
  const { id } = useParams({ from: '/character/$id' });

  const { data, isLoading, isError } = useQuery(
    ['character', id],
    () => fetchCharacterById(id!)
  );

  if (isLoading) return <div>Loading...</div>;
  if (isError || !data) return <div>Character not found.</div>;

  return (
    <div>
      <h2>{data.name}</h2>
      <img src={data.image} alt={data.name} />
      <p>Status: {data.status}</p>
      <p>Species: {data.species}</p>
    </div>
  );
};
