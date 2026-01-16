import axios from 'axios';

export interface Blog {
    id: string;
    title: string;
    category: string[];
    description: string;
    date: string;
    coverImage: string;
    content: string;
}

const api = axios.create({
    baseURL: 'http://localhost:3001',
});

export const getBlogs = async (): Promise<Blog[]> => {
    const response = await api.get('/blogs');
    return response.data;
};

export const getBlogById = async (id: string): Promise<Blog> => {
    const response = await api.get(`/blogs/${id}`);
    return response.data;
};

export const createBlog = async (blog: Omit<Blog, 'id' | 'date'>): Promise<Blog> => {
    const response = await api.post('/blogs', {
        ...blog,
        date: new Date().toISOString(),
    });
    return response.data;
};
