import { useQuery } from '@tanstack/react-query';


const Query = () => {
  const { data: comments, isLoading, error } = useQuery({
    queryFn: () =>
      fetch('https://peopleblox.io/api/get-competency-file?fileName=industry.json',{headers: {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, PATCH",
    "Access-Control-Allow-Headers": "X-Requested-With, content-type, Authorization"
  }
  }),
      queryKey: ['comments'],
  });

  // Show a loading message while data is fetching
  if (isLoading) {
    return <h2>Loading...</h2>;
  }

  // to handle error
  if (error) {
    return <div className="error">Error: error fetching</div>
  }

  return (
    <div>
      <h1 className='title'>ImageUrls</h1>
      {comments.map((comment) => (
        <h2 key={comment.Industry} className="users">
          {comment.Industry}.  
          {comment.ImageUrl}
        </h2>
      ))}
    </div>
  );
};

export default Query;