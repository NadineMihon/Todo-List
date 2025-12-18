import { useState } from "react";
import { useUpdateTodoList } from "../../hooks/useUpdateTodoList";

export const TodoList = ({ todoList, updateTodoList }) => {
    const [newTitle, setNewTitle] = useState('');
    const [editItemId, setEditItemId] = useState(null);

    const { deleteTodo, editTodo } = useUpdateTodoList();

    const openEditForm = (item) => {
        setEditItemId(item._id);
        setNewTitle(item.title);
    };

    const editTodoItem = async (id) => {
        try {
            await editTodo(id, newTitle); 

            updateTodoList();
            
        } catch (e) {
            console.log(e);
        }
    };

    const deleteTodoItem = async (title) => {
        try {
            await deleteTodo(title); 

            updateTodoList();
            
        } catch (e) {
            console.log(e);
        }
    };

    return (
        <div>
            {
                !todoList.length && <>Loading...</>
            }
            {
                todoList.map((item) => <div key={item._id}>
                    {item.title} &nbsp;
                    {
                        !editItemId && <>
                            <span onClick={() => openEditForm(item)}>Редактировать</span> &nbsp;
                            <span onClick={() => deleteTodoItem(item.title)}>Удалить</span>
                        </>
                    }
                    {
                        editItemId === item._id && <>
                            <form>
                                <input 
                                    type="text" 
                                    placeholder="Название задачи" 
                                    value={newTitle} 
                                    onChange={(e) => setNewTitle(e.target.value)} 
                                /> &nbsp;
                                <button onClick={() => editTodoItem(item._id)}>Сохранить</button> &nbsp;
                                <button onClick={() => setEditItemId(null)}>Отмена</button>
                            </form>
                        </>
                    }
                </div>)
            }
        </div>
    )
};