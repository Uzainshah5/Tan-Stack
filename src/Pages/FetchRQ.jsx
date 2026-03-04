import React from "react";
import { fetchPosts } from "../API/api";
import { useQuery } from "@tanstack/react-query";

export const FetchRQ = () => {
    const { data, isPending, isError, error } = useQuery({
        queryKey: ['posts'],//useState
        queryFn: fetchPosts //useEffect
    })

    if (isPending) return <p><i>Loading...</i></p>
    if (isError) return <p><i>Something went wrong ,Error:{error.message || "Something went wrong "}</i></p>

    return (
        <div>
            <ul>
                {data?.map((curElem) => {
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