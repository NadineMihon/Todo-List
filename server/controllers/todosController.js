const TodosModel = require('../models/TodosModel');

class TodosController {
    async getTodos (req, res) {
        try {
            const result = await TodosModel.find({});
            
            return res.status(200).json({ todos: result});
        } catch (e) {
            return res.status(400).json({ message: 'Произошла ошибка при получении' });
        }
    };

    async addTodo (req, res) {
        try {
            if (!req.body.title) {
                return res.status(400).json({ message: 'Пожалуйста, добавьте заголовок' });
                
            }

            const todoModel = new TodosModel({ title: req.body.title });

            await todoModel.save();

            return res.status(200).json({ message: 'Задача успешно добавлена' });
        } catch (e) {
            return res.status(400).json({ message: 'Произошла ошибка при добавлении' });
        }     
    };

    async deleteTodo (req, res) {
        try {
            if (!req.body.title) {
                return res.status(400).json({ message: 'Пожалуйста, добавьте заголовок' });
            }

            const { deletedCount } = await TodosModel.deleteOne({ title: req.body.title });

            if (deletedCount === 0) {
                return res.status(400).json({ message: 'К сожалению, не получилось удалить задачу' });
            }

            return res.status(200).json({ message: 'Задача успешно удалена' });
        } catch (e) {
            return res.status(400).json({ message: 'Произошла ошибка при удалении' });
        }    
    };

    async editTodo (req, res) {
        try {
            if (!req.body.title) {
                return res.status(400).json({ message: 'Пожалуйста, добавьте заголовок' });
            }

            const updatedTodo = await TodosModel.findOneAndUpdate(
                { _id: req.params.id },
                { $set: { title: req.body.title } },
                { new: true }
            );

            if (!updatedTodo) {
                return res.status(400).json({ message: 'К сожалению, не получилось редактировать задачу' });
            }

            return res.status(200).json({ 
                message: 'Задача успешно изменена',
                todo: updatedTodo
            });
        } catch (e) {
            return res.status(400).json({ message: 'Произошла ошибка при редактировании' });
        }
    };
};

module.exports = new TodosController();