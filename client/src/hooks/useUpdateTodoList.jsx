import { useCallback } from "react";

export const useUpdateTodoList = () => {
    const BASE_URL = 'http://localhost:3002/api/todos';

    const asyncAction = useCallback(async (endpoint, options = {}) => {
        try {
            const res = await fetch(`${BASE_URL}${endpoint}`, {
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                },  
                ...options
            })

            if (res.status !== 200) {
                const json = await res.json();
                alert(json.message);
                return;
            }
                
            return await res.json();

        } catch (e) {
            console.log(e);
        }    
    }, []);

    const addTodo = useCallback(async (title) => {
        return asyncAction('/add', {
            method: 'POST',
            body: JSON.stringify({ title })
        })
    }, [asyncAction]);

    const deleteTodo = useCallback(async (title) => {
        return asyncAction('/delete', {
            method: 'DELETE',
            body: JSON.stringify({ title })
        })
    }, [asyncAction]);

    const editTodo = useCallback(async (id, newTitle) => {
        return asyncAction(`/edit/${id}`, {
            method: 'PATCH',
            body: JSON.stringify({ title: newTitle })
        })
    }, [asyncAction]);

    return {
        addTodo,
        deleteTodo,
        editTodo
    }
};