
import { useQuery } from '@apollo/client';
import { GET_POSTS } from '../../lib/queries';

export default function BlogPage() {
  const { loading, error, data } = useQuery(GET_POSTS);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error loading posts: {error.message}</p>;

  return (
    <div>
      <h1>WordPress Posts</h1>
      {data?.posts?.nodes?.map((post, idx) => (
        <div key={idx}>
          <h2>{post.title}</h2>
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
        </div>
      ))}
    </div>
  );
}
