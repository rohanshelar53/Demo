
import React from 'react';
import { Character } from '../types/character';
import { useNavigate } from '@tanstack/react-router';

interface Props {
  characters: Character[];
}

export const CharacterTable: React.FC<Props> = ({ characters }) => {
  const navigate = useNavigate();

  return (
    <table border="1" cellPadding="8" cellSpacing="0">
      <thead>
        <tr>
          <th>Name</th>
          <th>Status</th>
          <th>Species</th>
        </tr>
      </thead>
      <tbody>
        {characters.map((char) => (
          <tr key={char.id} style={{ cursor: 'pointer' }} onClick={() => navigate({ to: `/character/${char.id}` })}>
            <td>{char.name}</td>
            <td>{char.status}</td>
            <td>{char.species}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
