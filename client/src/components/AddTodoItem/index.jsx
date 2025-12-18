import { useState } from "react"
import { useUpdateTodoList } from "../../hooks/useUpdateTodoList";

export const AddTodoItem = ({ updateTodoList }) => {
    const [title, setTitle] = useState('');

    const { addTodo } = useUpdateTodoList();

    const onSubmit = async (e) => {
        e.preventDefault();

        try {
            await addTodo(title); 

            updateTodoList();

            setTitle('');
            
        } catch (e) {
            console.log(e);
        }
    };

    return (
        <form onSubmit={onSubmit}>
            <input type="text" placeholder="Название задачи" value={title} onChange={(e) => setTitle(e.target.value)} />
            <br />
            <br />
            <button type="submit">Добавить</button>
        </form>
    )
}