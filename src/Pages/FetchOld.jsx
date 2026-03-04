import React from "react";
import { fetchPosts } from "../API/api";

export const FetchOld = () => {
    //had to manage three diff states for one api call
    const [post, setPost] = React.useState([]);
    const [isLoading, setIsLoading] = React.useState(true);
    const [isError, setIsError] = React.useState(false);


    const getPostsData = async () => {
        try {
            const data = await fetchPosts();
            setPost(data);
            setIsLoading(false)
        } catch (error) {
            console.log(error);
            setIsError(true);
        }
    };

    React.useEffect(() => {
        getPostsData();
    }, []);

    if (isLoading) return <p><i>Loading...</i></p>
    if (isError) return <p><i>Something went wrong</i></p>

    return (
        <div>
            <ul>
                {post.map((curElem) => {
                    const { id, title, body } = curElem;

                    return (
                        <li key={id}>
                            <p>{id}</p>
                            <p>{title}</p>
                            <p>{body}</p>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
};