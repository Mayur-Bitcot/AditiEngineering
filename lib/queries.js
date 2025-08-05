// lib/queries.js
import { gql } from '@apollo/client';

export const GET_POSTS = gql`
  query GetPosts {
    posts(first: 5) {
      nodes {
        title
        content
      }
    }
  }
`;
