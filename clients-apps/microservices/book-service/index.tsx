"use client";

import { GET_ALL_BOOK } from "@/components/apis/BookService";
import { useEffect, useState } from "react";

interface Book {
    id: number;
    title: string;
    author: string;
    language: string;
    rating: number;
    views: number;
    isSubscribed: boolean;
}

export default function BookListPage() {
    const [books, setBooks] = useState<Book[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    const fetchBooks = async () => {
        try {
            const results = await GET_ALL_BOOK();
            if (results.data && Object.values(results.data).length > 0) {
                setBooks(results.data); 
            } else {
                setBooks([]);
            }
        } catch (error) {
            console.error("Error fetching books:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBooks();
    }, []);

    if (loading) {
        return <p>Loading data buku...</p>;
    }

    return (
        <div>
            <h1>Book Lists</h1>

            <div>
                <input type="text" placeholder="Search here..." />
                <button onClick={fetchBooks}>Refresh</button>
            </div>

            <table>
                <thead>
                    <tr>
                        <th>No</th>
                        <th>Title</th>
                        <th>Author</th>
                        <th>Language</th>
                        <th>Rate/View</th>
                        <th>Subscribe</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {books.map((book, index) => (
                        <tr key={index}>
                            <td>{index + 1}</td>
                            <td>{book.title}</td>
                            <td>{book.author}</td>
                            <td>{book.language}</td>
                            <td>
                                ⭐ {book.rating} | 👁 {book.views}
                            </td>
                            <td>{book.isSubscribed ? "Yes" : "No"}</td>
                            <td></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}