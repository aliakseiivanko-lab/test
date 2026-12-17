/*
  ЗАДАНИЯ ДЛЯ РОБОТА  (файл должен лежать рядом с robot.html)

  Чтобы изменить задание: поправьте функцию ниже и обновите страницу (F5).
  Чтобы добавить задание: допишите функцию с именем  <тип>_task_<номер>
  Типы: algo, for, while, if, cif. Номера идут подряд: 1, 2, 3 ...
  Новые задания сами появятся в меню «Задания».

  Что можно вызывать внутри функции (клетки считаются как (строка, столбец), с 1):
    app.clear_task()                      - очистить поле (вызывать первым)
    app.field(m, n)                       - размер поля: m строк, n столбцов
    app.robot.start_pos(m, n)             - стартовая клетка робота
    app.add_end_position(m, n)            - конечная клетка
    app.add_wall('left'|'right'|'up'|'down', m, n)  - стена у клетки
    app.mark_cell_to_fill(m, n)           - клетка, которую нужно закрасить
    app.add_filled_cell(m, n)             - клетка, закрашенная с самого начала
    app.save_environment_to_memory()      - сохранить окружение (вызывать последним)
  Доступен модуль random.

  Внутри текста нельзя использовать обратный апостроф ` и сочетание ${
*/
var ROBOT_TASKS = String.raw`
import random
TASK_VARIANT = -1
def _if_pick(n):
    if 0 <= TASK_VARIANT < n:
        return TASK_VARIANT
    return random.randrange(n)
algo_task_1_text = """
Робот должен закрасить клетку 3, двигаясь влево от клетки 2.
"""
# Алгоритмические задания (algo_tasks)
def algo_task_1(app, input_value):
    # Задание: переместить робота из стартовой клетки в финишную.
    # Сцена: поле 5x5; старт (1,1), финиш (1,2); стен и клеток для закрашивания нет.
    app.clear_task()
    app.field(5, 5)
    app.robot.start_pos(1,1)
    app.add_end_position(1,2)    
    app.save_environment_to_memory()
    

def algo_task_2(app, input_value): 
    # Задание: переместить робота из стартовой клетки в финишную.
    # Сцена: поле 5x5; старт (3,3), финиш (5,3); стен и клеток для закрашивания нет.
    app.clear_task()
    app.field(5, 5)
    app.robot.start_pos(3,3)
    app.add_end_position(5,3)    
    app.save_environment_to_memory()
    

def algo_task_3(app, input_value):
    # Задание: провести робота к финишу, обходя препятствие.
    # Сцена: поле 5x5; старт (5,5), финиш (5,3); стены слева у (5,4) и (4,4); закрашивать нечего.
    app.clear_task()
    app.field(5, 5)
    app.robot.start_pos(5,5)
    app.add_end_position(5,3) 
    app.add_wall('left',5,4)
    app.add_wall('left',4,4)   
    app.save_environment_to_memory()
    

def algo_task_4(app, input_value):
    # Задание: добраться до финиша и закрасить клетку (3,2).
    # Сцена: поле 5x5; старт (5,1), финиш (3,3); стены слева у (5,2) и (4,2).
    app.clear_task()
    app.field(5, 5)
    app.robot.start_pos(5,1)
    app.add_end_position(3,3) 
    app.add_wall('left',5,2)
    app.add_wall('left',4,2)
    app.mark_cell_to_fill(3,2)   
    app.save_environment_to_memory()

def algo_task_5(app, input_value):
    # Задание: подняться к верхнему ряду и закрасить клетки (1,3), (1,4), (1,5).
    # Сцена: поле 5x5; старт (2,3), финиш (1,5); цикл ставит нижние стены и отмечает клетки верхнего ряда.
    app.clear_task()
    app.field(5, 5)
    app.robot.start_pos(2,3)
    app.add_end_position(1,5)
    for i in range(3,6): 
        app.add_wall('down',1,i)
        app.mark_cell_to_fill(1,i)   
    app.save_environment_to_memory()

def algo_task_6(app, input_value):
    # Задание: пройти по горизонтальному коридору и закрасить его клетки.
    # Сцена: поле 5x7; старт (3,2), финиш (3,6); стены слева/справа и сверху/снизу вдоль ряда 3.
    app.clear_task()
    app.field(5, 7)
    app.robot.start_pos(3, 2)
    app.add_end_position(3, 6)
    app.add_wall('left',3,2)
    app.add_wall('right',3,6)
    for i in range(2,7):
        app.mark_cell_to_fill(3,i)
        app.add_wall('up',3,i)
        app.add_wall('down',3,i)    
    app.save_environment_to_memory()

def algo_task_7(app, input_value):
    # Задание: закрасить главную диагональ поля.
    # Сцена: поле 5x5; старт (1,1), финиш (5,5); цикл отмечает клетки (2,2), (3,3), (4,4), (5,5).
    app.clear_task()
    app.field(5,5)
    app.robot.start_pos(1,1)
    for i in range(2,6):
        app.mark_cell_to_fill(i,i)
    app.add_end_position(5,5)
    app.save_environment_to_memory()

def algo_task_8(app, input_value):
    # Задание: закрасить все клетки по периметру поля.
    # Сцена: поле 4x4; старт и финиш в (1,1); цикл обходит четыре стороны рамки.
    app.clear_task()
    app.field(4, 4)
    app.robot.start_pos(1, 1)
    app.add_end_position(1, 1)
    for i in range(1,5):
        app.mark_cell_to_fill(i,1)
        app.mark_cell_to_fill(1,i)
        app.mark_cell_to_fill(i,4)
        app.mark_cell_to_fill(4,i)
    app.save_environment_to_memory()
    

def algo_task_9(app, input_value):
    # Задание: пройти по змейке, построенной стенами со сдвигом по рядам.
    # Сцена: поле 5x5; старт (1,1), финиш (5,5); в чётных рядах стены снизу у столбцов 2-5, в нечётных — у 1-4.
    app.clear_task()
    app.field(5,5)
    app.robot.start_pos(1, 1)
    app.add_end_position(5, 5)
    for i in range(1,6):
        if i%2==0:
            app.add_wall('down',i, 5)
            app.add_wall('down',i, 4)
            app.add_wall('down',i, 3)
            app.add_wall('down',i, 2)
        else:
            app.add_wall('down',i, 1) 
            app.add_wall('down',i, 2)
            app.add_wall('down',i, 3)
            app.add_wall('down',i, 4)
    app.save_environment_to_memory()

def algo_task_10(app, input_value):
    # Задание: пройти лабиринт из (8,8) в (1,1) и закрасить клетку (5,1).
    # Сцена: поле 8x8; стены заданы списком и тремя циклами; финиш (1,1).
    app.clear_task()
    app.field(8, 8)    # Сначала устанавливаем размер поля
    
    # Устанавливаем стартовую позицию робота после установки размера поля
    app.robot.start_pos(8, 8)  # Теперь это будет работать, так как поле 8x8
    app.mark_cell_to_fill(5,1)

    app.add_wall('down',2,4)
    app.add_wall('down',4,4)
    app.add_wall('down',4,1)
    app.add_wall('down',4,6)
    app.add_wall('down',7,6)
    app.add_wall('down',6,5)
    app.add_wall('down',6,8)

    app.add_wall('right',3,1)
    app.add_wall('right',2,2)
    app.add_wall('right',2,4)
    app.add_wall('right',4,2)
    app.add_wall('right',2,2)
    app.add_wall('right',5,4)
    app.add_wall('right',3,3)
    app.add_wall('right',8,7)

    for i in range(4):
        app.add_wall('right',4+i,2)
        app.add_wall('down',3,i+2)
        app.add_wall('down',5,i+4)
    for i in range(3):
        app.add_wall('down',1,i+1)
        app.add_wall('right',5+i,1)
        app.add_wall('left',6+i,4)
    for i in range(2):                
        app.add_wall('right',1+i,4)
        app.add_wall('right',7+i,4)
        app.add_wall('right',2+i,5)
        app.add_wall('right',3+i,6)
        app.add_wall('right',6+i,6)
        app.add_wall('down',1,6+i)
        app.add_wall('down',2,7+i)
        app.add_wall('right',4+i,7) 
        
    app.add_end_position(1, 1)
    app.save_environment_to_memory()

def algo_task_11(app, input_value):
    # Задание: пройти вертикальную змейку и закрасить клетки перехода между столбцами.
    # Сцена: поле 6x6; старт (1,1), финиш (6,6); цикл по столбцам ставит стены справа и отмечает нижнюю или верхнюю клетку.
    app.clear_task()
    app.field(6, 6)
    app.robot.start_pos(1, 1)
    app.add_end_position(6, 6)
    for c in range(1, 6):
        if c % 2 == 1:
            for r in range(1, 6):
                app.add_wall('right', r, c)
            app.mark_cell_to_fill(6, c)
        else:
            for r in range(2, 7):
                app.add_wall('right', r, c)
            app.mark_cell_to_fill(1, c)
    app.save_environment_to_memory()

def algo_task_12(app, input_value):
    # Задание: пройти спираль к центру и закрасить её угловые клетки.
    # Сцена: поле 5x5; старт (1,1), финиш (3,3); четыре цикла строят стены спирали, затем отмечаются семь клеток.
    app.clear_task()
    app.field(5, 5)
    app.robot.start_pos(1, 1)
    app.add_end_position(3, 3)
    for c in range(1, 5):
        app.add_wall('down', 1, c)
    for r in range(2, 5):
        app.add_wall('right', r, 4)
    for c in range(2, 5):
        app.add_wall('down', 4, c)
    for r in range(3, 5):
        app.add_wall('right', r, 1)
    app.add_wall('down', 2, 2)
    app.add_wall('down', 2, 3)
    app.add_wall('right', 3, 3)
    app.add_wall('down', 3, 3)
    for (m, n) in [(1, 5), (5, 5), (5, 1), (2, 1), (2, 4), (4, 4), (4, 2)]:
        app.mark_cell_to_fill(m, n)
    app.save_environment_to_memory()

def algo_task_13(app, input_value):
    # Задание: пройти лестницу-коридор снизу слева вверх направо и закрасить весь путь.
    # Сцена: поле 6x6; старт (6,1), финиш (1,6); стены обрамляют диагональный коридор, отмечаются все его клетки.
    app.clear_task()
    app.field(6, 6)
    app.robot.start_pos(6, 1)
    app.add_end_position(1, 6)
    app.add_wall('up', 6, 1)
    app.add_wall('right', 6, 2)
    app.add_wall('up', 5, 2)
    app.add_wall('left', 5, 2)
    app.add_wall('down', 5, 3)
    app.add_wall('right', 5, 3)
    app.add_wall('up', 4, 3)
    app.add_wall('left', 4, 3)
    app.add_wall('down', 4, 4)
    app.add_wall('right', 4, 4)
    app.add_wall('up', 3, 4)
    app.add_wall('left', 3, 4)
    app.add_wall('down', 3, 5)
    app.add_wall('right', 3, 5)
    app.add_wall('up', 2, 5)
    app.add_wall('left', 2, 5)
    app.add_wall('down', 2, 6)
    app.add_wall('left', 1, 6)
    app.mark_cell_to_fill(6, 1)
    app.mark_cell_to_fill(6, 2)
    app.mark_cell_to_fill(5, 2)
    app.mark_cell_to_fill(5, 3)
    app.mark_cell_to_fill(4, 3)
    app.mark_cell_to_fill(4, 4)
    app.mark_cell_to_fill(3, 4)
    app.mark_cell_to_fill(3, 5)
    app.mark_cell_to_fill(2, 5)
    app.mark_cell_to_fill(2, 6)
    app.mark_cell_to_fill(1, 6)
    app.save_environment_to_memory()

def algo_task_14(app, input_value):
    # Задание: пройти коридор-змейку и закрасить все его клетки.
    # Сцена: поле 5x5; старт (1,1), финиш (5,5); стены обрамляют змейку по рядам 1, 3 и 5.
    app.clear_task()
    app.field(5, 5)
    app.robot.start_pos(1, 1)
    app.add_end_position(5, 5)
    app.add_wall('down', 1, 1)
    app.add_wall('down', 1, 2)
    app.add_wall('down', 1, 3)
    app.add_wall('down', 1, 4)
    app.add_wall('left', 2, 5)
    app.add_wall('down', 3, 5)
    app.add_wall('up', 3, 4)
    app.add_wall('down', 3, 4)
    app.add_wall('up', 3, 3)
    app.add_wall('down', 3, 3)
    app.add_wall('up', 3, 2)
    app.add_wall('down', 3, 2)
    app.add_wall('up', 3, 1)
    app.add_wall('right', 4, 1)
    app.add_wall('up', 5, 2)
    app.add_wall('up', 5, 3)
    app.add_wall('up', 5, 4)
    app.add_wall('up', 5, 5)
    app.mark_cell_to_fill(1, 1)
    app.mark_cell_to_fill(1, 2)
    app.mark_cell_to_fill(1, 3)
    app.mark_cell_to_fill(1, 4)
    app.mark_cell_to_fill(1, 5)
    app.mark_cell_to_fill(2, 5)
    app.mark_cell_to_fill(3, 5)
    app.mark_cell_to_fill(3, 4)
    app.mark_cell_to_fill(3, 3)
    app.mark_cell_to_fill(3, 2)
    app.mark_cell_to_fill(3, 1)
    app.mark_cell_to_fill(4, 1)
    app.mark_cell_to_fill(5, 1)
    app.mark_cell_to_fill(5, 2)
    app.mark_cell_to_fill(5, 3)
    app.mark_cell_to_fill(5, 4)
    app.mark_cell_to_fill(5, 5)
    app.save_environment_to_memory()

def algo_task_15(app, input_value):
    # Задание: пройти по коридору, заходя в каждую нишу, и закрасить ниши.
    # Сцена: поле 5x9; старт (3,1), финиш (3,9); коридор в ряду 3, ниши сверху в столбцах 2, 4, 6, 8.
    app.clear_task()
    app.field(5, 9)
    app.robot.start_pos(3, 1)
    app.add_end_position(3, 9)
    app.add_wall('up', 3, 1)
    app.add_wall('down', 3, 1)
    app.add_wall('down', 3, 2)
    app.add_wall('up', 3, 3)
    app.add_wall('down', 3, 3)
    app.add_wall('down', 3, 4)
    app.add_wall('up', 3, 5)
    app.add_wall('down', 3, 5)
    app.add_wall('down', 3, 6)
    app.add_wall('up', 3, 7)
    app.add_wall('down', 3, 7)
    app.add_wall('down', 3, 8)
    app.add_wall('up', 3, 9)
    app.add_wall('down', 3, 9)
    app.add_wall('up', 2, 2)
    app.add_wall('left', 2, 2)
    app.add_wall('right', 2, 2)
    app.add_wall('up', 2, 4)
    app.add_wall('left', 2, 4)
    app.add_wall('right', 2, 4)
    app.add_wall('up', 2, 6)
    app.add_wall('left', 2, 6)
    app.add_wall('right', 2, 6)
    app.add_wall('up', 2, 8)
    app.add_wall('left', 2, 8)
    app.add_wall('right', 2, 8)
    app.mark_cell_to_fill(2, 2)
    app.mark_cell_to_fill(2, 4)
    app.mark_cell_to_fill(2, 6)
    app.mark_cell_to_fill(2, 8)
    app.save_environment_to_memory()

def algo_task_16(app, input_value):
    # Задание: подняться в каждый зубец гребёнки, закрасить его верхнюю клетку и вернуться.
    # Сцена: поле 5x7; старт (5,1), финиш (5,7); зубцы в столбцах 1, 3, 5, 7 разной высоты.
    app.clear_task()
    app.field(5, 7)
    app.robot.start_pos(5, 1)
    app.add_end_position(5, 7)
    app.add_wall('up', 5, 2)
    app.add_wall('up', 5, 4)
    app.add_wall('up', 5, 6)
    app.add_wall('up', 2, 1)
    app.add_wall('right', 2, 1)
    app.add_wall('right', 3, 1)
    app.add_wall('right', 4, 1)
    app.add_wall('up', 4, 3)
    app.add_wall('left', 4, 3)
    app.add_wall('right', 4, 3)
    app.add_wall('up', 3, 5)
    app.add_wall('left', 3, 5)
    app.add_wall('right', 3, 5)
    app.add_wall('left', 4, 5)
    app.add_wall('right', 4, 5)
    app.add_wall('left', 1, 7)
    app.add_wall('left', 2, 7)
    app.add_wall('left', 3, 7)
    app.add_wall('left', 4, 7)
    app.mark_cell_to_fill(2, 1)
    app.mark_cell_to_fill(4, 3)
    app.mark_cell_to_fill(3, 5)
    app.mark_cell_to_fill(1, 7)
    app.save_environment_to_memory()

def algo_task_17(app, input_value):
    # Задание: пройти лабиринт без развилок от старта до финиша и закрасить повороты.
    # Сцена: поле 7x7; старт (7,1), финиш (7,7); стены заданы списком, отмечаются восемь клеток-поворотов.
    app.clear_task()
    app.field(7, 7)
    app.robot.start_pos(7, 1)
    app.add_end_position(7, 7)
    app.add_wall('right', 7, 1)
    app.add_wall('left', 7, 3)
    app.add_wall('up', 7, 4)
    app.add_wall('right', 7, 5)
    app.add_wall('left', 7, 7)
    app.add_wall('right', 6, 1)
    app.add_wall('left', 6, 3)
    app.add_wall('right', 6, 3)
    app.add_wall('left', 6, 5)
    app.add_wall('right', 6, 5)
    app.add_wall('left', 6, 7)
    app.add_wall('up', 5, 1)
    app.add_wall('up', 5, 2)
    app.add_wall('down', 5, 2)
    app.add_wall('up', 5, 3)
    app.add_wall('right', 5, 3)
    app.add_wall('left', 5, 5)
    app.add_wall('right', 5, 5)
    app.add_wall('left', 5, 7)
    app.add_wall('left', 4, 5)
    app.add_wall('right', 4, 5)
    app.add_wall('left', 4, 7)
    app.add_wall('down', 3, 1)
    app.add_wall('up', 3, 2)
    app.add_wall('down', 3, 2)
    app.add_wall('up', 3, 3)
    app.add_wall('down', 3, 3)
    app.add_wall('up', 3, 4)
    app.add_wall('down', 3, 4)
    app.add_wall('up', 3, 5)
    app.add_wall('right', 3, 5)
    app.add_wall('left', 3, 7)
    app.add_wall('right', 2, 1)
    app.add_wall('left', 2, 7)
    app.add_wall('down', 1, 2)
    app.add_wall('down', 1, 3)
    app.add_wall('down', 1, 4)
    app.add_wall('down', 1, 5)
    app.add_wall('down', 1, 6)
    app.mark_cell_to_fill(5, 1)
    app.mark_cell_to_fill(5, 3)
    app.mark_cell_to_fill(7, 3)
    app.mark_cell_to_fill(7, 5)
    app.mark_cell_to_fill(3, 5)
    app.mark_cell_to_fill(3, 1)
    app.mark_cell_to_fill(1, 1)
    app.mark_cell_to_fill(1, 7)
    app.save_environment_to_memory()

def algo_task_18(app, input_value):
    # Задание: из центра дойти до конца каждого луча креста, закрасить его и вернуться.
    # Сцена: поле 7x7; старт и финиш в (4,4); стены обрамляют крест, закрашиваются концы лучей (1,4), (7,4), (4,1), (4,7).
    app.clear_task()
    app.field(7, 7)
    app.robot.start_pos(4, 4)
    app.add_end_position(4, 4)
    app.add_wall('up', 4, 1)
    app.add_wall('down', 4, 1)
    app.add_wall('up', 4, 2)
    app.add_wall('down', 4, 2)
    app.add_wall('up', 4, 3)
    app.add_wall('down', 4, 3)
    app.add_wall('up', 4, 5)
    app.add_wall('down', 4, 5)
    app.add_wall('up', 4, 6)
    app.add_wall('down', 4, 6)
    app.add_wall('up', 4, 7)
    app.add_wall('down', 4, 7)
    app.add_wall('left', 1, 4)
    app.add_wall('right', 1, 4)
    app.add_wall('left', 2, 4)
    app.add_wall('right', 2, 4)
    app.add_wall('left', 3, 4)
    app.add_wall('right', 3, 4)
    app.add_wall('left', 5, 4)
    app.add_wall('right', 5, 4)
    app.add_wall('left', 6, 4)
    app.add_wall('right', 6, 4)
    app.add_wall('left', 7, 4)
    app.add_wall('right', 7, 4)
    app.mark_cell_to_fill(1, 4)
    app.mark_cell_to_fill(7, 4)
    app.mark_cell_to_fill(4, 1)
    app.mark_cell_to_fill(4, 7)
    app.save_environment_to_memory()

def algo_task_19(app, input_value):
    # Задание: пройти три комнаты 3x3, соединённые проходами, и закрасить указанные клетки.
    # Сцена: поле 5x11; старт (3,1), финиш (3,11); стены комнат и проходов; закрасить (3,2), (2,5), (2,7), (4,5), (4,7), (3,10).
    app.clear_task()
    app.field(5, 11)
    app.robot.start_pos(3, 1)
    app.add_end_position(3, 11)
    app.add_wall('up', 2, 1)
    app.add_wall('up', 2, 2)
    app.add_wall('up', 2, 3)
    app.add_wall('right', 2, 3)
    app.add_wall('down', 4, 1)
    app.add_wall('down', 4, 2)
    app.add_wall('down', 4, 3)
    app.add_wall('right', 4, 3)
    app.add_wall('up', 3, 4)
    app.add_wall('down', 3, 4)
    app.add_wall('up', 2, 5)
    app.add_wall('left', 2, 5)
    app.add_wall('up', 2, 6)
    app.add_wall('up', 2, 7)
    app.add_wall('right', 2, 7)
    app.add_wall('down', 4, 5)
    app.add_wall('left', 4, 5)
    app.add_wall('down', 4, 6)
    app.add_wall('down', 4, 7)
    app.add_wall('right', 4, 7)
    app.add_wall('up', 3, 8)
    app.add_wall('down', 3, 8)
    app.add_wall('up', 2, 9)
    app.add_wall('left', 2, 9)
    app.add_wall('up', 2, 10)
    app.add_wall('up', 2, 11)
    app.add_wall('down', 4, 9)
    app.add_wall('left', 4, 9)
    app.add_wall('down', 4, 10)
    app.add_wall('down', 4, 11)
    app.mark_cell_to_fill(3, 2)
    app.mark_cell_to_fill(2, 5)
    app.mark_cell_to_fill(2, 7)
    app.mark_cell_to_fill(4, 5)
    app.mark_cell_to_fill(4, 7)
    app.mark_cell_to_fill(3, 10)
    app.save_environment_to_memory()

def algo_task_20(app, input_value):
    # Задание: пройти лабиринт из левого нижнего угла в правый нижний, заглянув в каждый тупик и закрасив его.
    # Сцена: поле 8x8; старт (8,1), финиш (8,8); длинный список стен задаёт тупики; закрасить семь клеток.
    app.clear_task()
    app.field(8, 8)
    app.robot.start_pos(8, 1)
    app.add_end_position(8, 8)
    app.add_wall('down', 1, 2)
    app.add_wall('down', 1, 3)
    app.add_wall('down', 1, 4)
    app.add_wall('down', 1, 6)
    app.add_wall('down', 1, 7)
    app.add_wall('right', 2, 1)
    app.add_wall('left', 2, 5)
    app.add_wall('right', 2, 5)
    app.add_wall('left', 2, 8)
    app.add_wall('up', 3, 2)
    app.add_wall('down', 3, 2)
    app.add_wall('up', 3, 3)
    app.add_wall('down', 3, 3)
    app.add_wall('right', 3, 3)
    app.add_wall('left', 3, 5)
    app.add_wall('right', 3, 5)
    app.add_wall('up', 3, 7)
    app.add_wall('down', 3, 7)
    app.add_wall('left', 3, 7)
    app.add_wall('right', 4, 1)
    app.add_wall('down', 4, 5)
    app.add_wall('left', 4, 5)
    app.add_wall('right', 4, 5)
    app.add_wall('left', 4, 8)
    app.add_wall('up', 5, 2)
    app.add_wall('down', 5, 2)
    app.add_wall('up', 5, 3)
    app.add_wall('down', 5, 3)
    app.add_wall('up', 5, 4)
    app.add_wall('down', 5, 4)
    app.add_wall('right', 5, 4)
    app.add_wall('up', 5, 6)
    app.add_wall('down', 5, 6)
    app.add_wall('left', 5, 6)
    app.add_wall('up', 5, 7)
    app.add_wall('down', 5, 7)
    app.add_wall('right', 6, 1)
    app.add_wall('left', 6, 8)
    app.add_wall('up', 7, 2)
    app.add_wall('down', 7, 2)
    app.add_wall('right', 7, 2)
    app.add_wall('up', 7, 7)
    app.add_wall('down', 7, 7)
    app.add_wall('left', 7, 7)
    app.add_wall('right', 8, 1)
    app.add_wall('left', 8, 8)
    app.mark_cell_to_fill(3, 3)
    app.mark_cell_to_fill(5, 4)
    app.mark_cell_to_fill(7, 2)
    app.mark_cell_to_fill(4, 5)
    app.mark_cell_to_fill(3, 7)
    app.mark_cell_to_fill(5, 6)
    app.mark_cell_to_fill(7, 7)
    app.save_environment_to_memory()

# Задания на циклы For (for_tasks)
def for_task_1(app, task_number):
    # Задание: пройти по горизонтальному коридору из (3,2) в (3,8).
    # Сцена: поле 5x9; стены слева/справа у концов коридора; цикл добавляет стены сверху и снизу для столбцов 2-8.
    app.clear_task()
    app.field(5, 9)
    app.robot.start_pos(3, 2)
    app.add_end_position(3, 8)
    app.add_wall('left',3,2)
    app.add_wall('right',3,8)
    for i in range(7):        
        app.add_wall('up',3,i+2)
        app.add_wall('down',3,i+2)    
    app.save_environment_to_memory()
    

def for_task_2(app, input_value):
    # Задание: пройти по коридору и закрасить клетки (3,3)-(3,8).
    # Сцена: поле 5x9; старт (3,2), финиш (3,8); цикл по столбцам 3-8 ставит стены сверху/снизу и отмечает клетки.
    app.clear_task()
    app.field(5, 9)
    app.robot.start_pos(3, 2)
    app.add_end_position(3, 8)
    app.add_wall('left',3,2)
    app.add_wall('right',3,8)
    app.add_wall('up',3,2)
    app.add_wall('down',3,2)
    for i in range(3,9):
        app.mark_cell_to_fill(3,i)
        app.add_wall('up',3,i)
        app.add_wall('down',3,i)    
    app.save_environment_to_memory()

def for_task_3(app, input_value):
    # Задание: пройти по коридору и закрасить клетки (3,2)-(3,7).
    # Сцена: поле 5x9; старт (3,2), финиш (3,8); цикл по столбцам 2-7 ставит стены и отмечает клетки.
    app.clear_task()
    app.field(5, 9)
    app.robot.start_pos(3, 2)
    app.add_end_position(3, 8)
    app.add_wall('left',3,2)
    app.add_wall('right',3,8)
    app.add_wall('up',3,8)
    app.add_wall('down',3,8)
    for i in range(2,8):
        app.mark_cell_to_fill(3,i)
        app.add_wall('up',3,i)
        app.add_wall('down',3,i)    
    app.save_environment_to_memory()

def for_task_4(app, input_value):
    # Задание: пройти по коридору и закрасить клетки (3,2)-(3,8).
    # Сцена: поле 5x9; старт (3,2), финиш (3,8); цикл по столбцам 2-8 ставит стены сверху/снизу и отмечает клетки.
    app.clear_task()
    app.field(5, 9)
    app.robot.start_pos(3, 2)
    app.add_end_position(3, 8)
    app.add_wall('left',3,2)
    app.add_wall('right',3,8)    
    for i in range(2,9):
        app.mark_cell_to_fill(3,i)
        app.add_wall('up',3,i)
        app.add_wall('down',3,i)    
    app.save_environment_to_memory()

def for_task_5(app, input_value):
    # Задание: закрасить главную диагональ квадрата.
    # Сцена: поле 7x7; старт (1,1), финиш (7,7); цикл отмечает клетки (2,2)-(7,7).
    app.clear_task()
    app.field(7,7)
    app.robot.start_pos(1,1)
    for i in range(2,8):
        app.mark_cell_to_fill(i,i)
    app.add_end_position(7,7)
    app.save_environment_to_memory()

def for_task_6(app, input_value):
    # Задание: закрасить периметр поля.
    # Сцена: поле 4x4; старт и финиш в (1,1); цикл обходит четыре стороны рамки.
    app.clear_task()
    app.field(4, 4)
    app.robot.start_pos(1, 1)
    app.add_end_position(1, 1)
    for i in range(1,5):
        app.mark_cell_to_fill(i,1)
        app.mark_cell_to_fill(1,i)
        app.mark_cell_to_fill(i,4)
        app.mark_cell_to_fill(4,i)
    app.save_environment_to_memory()

def for_task_7(app, input_value):
    # Задание: пройти по змейке из стен на поле 7x5.
    # Сцена: старт (1,1), финиш (7,5); цикл по рядам 1-6 ставит нижние стены со сдвигом влево/вправо.
    app.clear_task()
    app.field(7,5)
    app.robot.start_pos(1, 1)
    app.add_end_position(7, 5)
    for i in range(1,7):
        if i%2==0:
            app.add_wall('down',i, 5)
            app.add_wall('down',i, 4)
            app.add_wall('down',i, 3)
            app.add_wall('down',i, 2)
        else:
            app.add_wall('down',i, 1) 
            app.add_wall('down',i, 2)
            app.add_wall('down',i, 3)
            app.add_wall('down',i, 4)
    app.save_environment_to_memory()

def for_task_8(app, input_value): 
    # Задание: пройти по нижнему ряду и закрасить верхние клетки каждого прохода.
    # Сцена: поле 4x11; старт (4,1), финиш (4,11); проходы — нечётные столбцы 1, 3, 5, 7, 9, 11; стены обрамляют их, отмечаются клетки (1,1), (1,3), (1,5), (1,7), (1,9), (1,11).
    app.clear_task()
    app.field(4, 11)
    app.robot.start_pos(4, 1)
    app.add_end_position(4, 11)
    app.add_wall('right', 1, 1)
    app.add_wall('left', 1, 3)
    app.add_wall('right', 1, 3)
    app.add_wall('left', 1, 5)
    app.add_wall('right', 1, 5)
    app.add_wall('left', 1, 7)
    app.add_wall('right', 1, 7)
    app.add_wall('left', 1, 9)
    app.add_wall('right', 1, 9)
    app.add_wall('left', 1, 11)
    app.add_wall('right', 2, 1)
    app.add_wall('left', 2, 3)
    app.add_wall('right', 2, 3)
    app.add_wall('left', 2, 5)
    app.add_wall('right', 2, 5)
    app.add_wall('left', 2, 7)
    app.add_wall('right', 2, 7)
    app.add_wall('left', 2, 9)
    app.add_wall('right', 2, 9)
    app.add_wall('left', 2, 11)
    app.add_wall('right', 3, 1)
    app.add_wall('left', 3, 3)
    app.add_wall('right', 3, 3)
    app.add_wall('left', 3, 5)
    app.add_wall('right', 3, 5)
    app.add_wall('left', 3, 7)
    app.add_wall('right', 3, 7)
    app.add_wall('left', 3, 9)
    app.add_wall('right', 3, 9)
    app.add_wall('left', 3, 11)
    app.add_wall('up', 4, 2)
    app.add_wall('up', 4, 4)
    app.add_wall('up', 4, 6)
    app.add_wall('up', 4, 8)
    app.add_wall('up', 4, 10)
    app.mark_cell_to_fill(1, 1)
    app.mark_cell_to_fill(1, 3)
    app.mark_cell_to_fill(1, 5)
    app.mark_cell_to_fill(1, 7)
    app.mark_cell_to_fill(1, 9)
    app.mark_cell_to_fill(1, 11)
    app.save_environment_to_memory()


def for_task_9(app, input_value):
    # Задание: пройти вертикальный коридор сверху вниз и закрасить все его клетки.
    # Сцена: поле 9x3; старт (2,2), финиш (8,2); цикл по рядам 2-8 ставит боковые стены и отмечает клетки.
    app.clear_task()
    app.field(9, 3)
    app.robot.start_pos(2, 2)
    app.add_end_position(8, 2)
    app.add_wall('up', 2, 2)
    app.add_wall('down', 8, 2)
    for r in range(2, 9):
        app.add_wall('left', r, 2)
        app.add_wall('right', r, 2)
        app.mark_cell_to_fill(r, 2)
    app.save_environment_to_memory()


def for_task_10(app, input_value):
    # Задание: пройти по вертикали и закрасить клетки столбца 4.
    # Сцена: поле 12x7; старт (2,4), финиш (1,4); стена сверху у (12,4); цикл по рядам 2-11 ставит стены, отмечает клетки и добавляет боковую стену по чётности ряда.
    app.clear_task()
    app.field(12, 7)
    app.robot.start_pos(2,4)
    app.add_end_position(1,4)
    app.add_wall('up',12,4)
    for i in range(2,12):
        app.add_wall('up',i,4)
        app.mark_cell_to_fill(i,4)
        if i%2==0:
            app.add_wall('right',i,4)            
        else:
            app.add_wall('left',i,4)           
    app.save_environment_to_memory()

def for_task_11(app, input_value):
    # Задание: закрасить побочную диагональ.
    # Сцена: поле 8x8; старт (8,1), финиш (1,8); цикл отмечает клетки (7,2), (6,3), (5,4), (4,5), (3,6), (2,7).
    app.clear_task()
    app.field(8, 8)
    app.robot.start_pos(8, 1)
    app.add_end_position(1, 8)
    for i in range(1, 7):
        app.mark_cell_to_fill(8 - i, 1 + i)
    app.save_environment_to_memory()

def for_task_12(app, input_value):
    # Задание: пройти по коридору и закрасить каждую вторую клетку.
    # Сцена: поле 3x15; старт (2,1), финиш (2,15); цикл ставит стены сверху/снизу коридора; закрашиваются столбцы 3, 5, 7, 9, 11, 13.
    app.clear_task()
    app.field(3, 15)
    app.robot.start_pos(2, 1)
    app.add_end_position(2, 15)
    for c in range(1, 16):
        app.add_wall('up', 2, c)
        app.add_wall('down', 2, c)
    app.mark_cell_to_fill(2, 3)
    app.mark_cell_to_fill(2, 5)
    app.mark_cell_to_fill(2, 7)
    app.mark_cell_to_fill(2, 9)
    app.mark_cell_to_fill(2, 11)
    app.mark_cell_to_fill(2, 13)
    app.save_environment_to_memory()

def for_task_13(app, input_value):
    # Задание: пройти лестницу-коридор снизу слева вверх направо и закрасить весь путь.
    # Сцена: поле 10x10; старт (10,1), финиш (1,10); стены обрамляют диагональный коридор, отмечаются все клетки пути.
    app.clear_task()
    app.field(10, 10)
    app.robot.start_pos(10, 1)
    app.add_end_position(1, 10)
    app.add_wall('left', 1, 10)
    app.add_wall('up', 2, 9)
    app.add_wall('left', 2, 9)
    app.add_wall('down', 2, 10)
    app.add_wall('up', 3, 8)
    app.add_wall('left', 3, 8)
    app.add_wall('down', 3, 9)
    app.add_wall('right', 3, 9)
    app.add_wall('up', 4, 7)
    app.add_wall('left', 4, 7)
    app.add_wall('down', 4, 8)
    app.add_wall('right', 4, 8)
    app.add_wall('up', 5, 6)
    app.add_wall('left', 5, 6)
    app.add_wall('down', 5, 7)
    app.add_wall('right', 5, 7)
    app.add_wall('up', 6, 5)
    app.add_wall('left', 6, 5)
    app.add_wall('down', 6, 6)
    app.add_wall('right', 6, 6)
    app.add_wall('up', 7, 4)
    app.add_wall('left', 7, 4)
    app.add_wall('down', 7, 5)
    app.add_wall('right', 7, 5)
    app.add_wall('up', 8, 3)
    app.add_wall('left', 8, 3)
    app.add_wall('down', 8, 4)
    app.add_wall('right', 8, 4)
    app.add_wall('up', 9, 2)
    app.add_wall('left', 9, 2)
    app.add_wall('down', 9, 3)
    app.add_wall('right', 9, 3)
    app.add_wall('up', 10, 1)
    app.add_wall('right', 10, 2)
    app.mark_cell_to_fill(1, 10)
    app.mark_cell_to_fill(2, 9)
    app.mark_cell_to_fill(2, 10)
    app.mark_cell_to_fill(3, 8)
    app.mark_cell_to_fill(3, 9)
    app.mark_cell_to_fill(4, 7)
    app.mark_cell_to_fill(4, 8)
    app.mark_cell_to_fill(5, 6)
    app.mark_cell_to_fill(5, 7)
    app.mark_cell_to_fill(6, 5)
    app.mark_cell_to_fill(6, 6)
    app.mark_cell_to_fill(7, 4)
    app.mark_cell_to_fill(7, 5)
    app.mark_cell_to_fill(8, 3)
    app.mark_cell_to_fill(8, 4)
    app.mark_cell_to_fill(9, 2)
    app.mark_cell_to_fill(9, 3)
    app.mark_cell_to_fill(10, 1)
    app.mark_cell_to_fill(10, 2)
    app.save_environment_to_memory()

def for_task_14(app, input_value):    
    # Задание: обойти квадратную рамку по периметру и закрасить её клетки.
    # Сцена: поле 8x8; старт и финиш в (1,2); рамка занимает строки и столбцы 2-7; циклы ставят стены и отмечают клетки рамки.
    app.clear_task()
    app.field(8, 8)
    app.robot.start_pos(1, 2)
    app.add_end_position(1, 2)
    app.add_wall('down',7,2)
    app.add_wall('left',2,2)
    app.add_wall('right',2,7)
    app.mark_cell_to_fill(7,2)
    app.mark_cell_to_fill(2,7)
    app.mark_cell_to_fill(2,2)
    app.mark_cell_to_fill(7,7)
    for i in range(3,8):
        app.add_wall('up',2,i)
        app.add_wall('down',7,i)
        app.add_wall('left',i,2)
        app.add_wall('right',i,7)  
        app.mark_cell_to_fill(i,2)
        app.mark_cell_to_fill(i,7)
        app.mark_cell_to_fill(2,i)
        app.mark_cell_to_fill(7,i)
    for i in range(3,8):
        app.add_wall('up',i,2)
        app.add_wall('up',i,7)
    for i in range(3,6):
        app.add_wall('right',7,i)
        app.add_wall('right',2,i)
    app.save_environment_to_memory()

def for_task_15(app, input_value):
    # Задание: пройти вертикальную змейку и закрасить крайние клетки столбцов.
    # Сцена: поле 7x8; старт (1,1), финиш (7,8); цикл по столбцам 1-7 ставит стены справа; в нечётных столбцах закрашивается нижняя клетка, в чётных — верхняя.
    app.clear_task()
    app.field(7, 8)
    app.robot.start_pos(1, 1)
    app.add_end_position(7, 8)
    for c in range(1, 8):
        if c % 2 == 1:
            for r in range(1, 7):
                app.add_wall('right', r, c)
            app.mark_cell_to_fill(7, c)
        else:
            for r in range(2, 8):
                app.add_wall('right', r, c)
            app.mark_cell_to_fill(1, c)
    app.save_environment_to_memory()

def for_task_16(app, input_value):
    # Задание: закрасить прямоугольник 8x2.
    # Сцена: поле 8x2; старт (1,1), финиш (1,2); цикл по рядам 1-8 отмечает обе клетки ряда.
    app.clear_task()
    app.field(8, 2)
    app.robot.start_pos(1, 1)
    app.add_end_position(1, 2)
    for r in range(1, 9):
        app.mark_cell_to_fill(r, 1)
        app.mark_cell_to_fill(r, 2)
    app.save_environment_to_memory()


def for_task_17(app, input_value):
    # Задание: пройти по коридору и закрасить клетки в зубцах снизу.
    # Сцена: поле 4x15; старт (2,1), финиш (2,15); коридор в ряду 2, зубцы в ряду 3 парами столбцов 1-2, 4-5, 7-8, 10-11, 13-14; закрашиваются клетки (3,2), (3,5), (3,8), (3,11), (3,14).
    app.clear_task()
    app.field(4, 15)
    app.robot.start_pos(2, 1)
    app.add_end_position(2, 15)
    for c in range(1, 16):
        app.add_wall('up', 2, c)
    app.add_wall('down', 2, 3)
    app.add_wall('down', 2, 6)
    app.add_wall('down', 2, 9)
    app.add_wall('down', 2, 12)
    app.add_wall('down', 2, 15)
    app.add_wall('down', 3, 1)
    app.add_wall('down', 3, 2)
    app.add_wall('down', 3, 4)
    app.add_wall('down', 3, 5)
    app.add_wall('down', 3, 7)
    app.add_wall('down', 3, 8)
    app.add_wall('down', 3, 10)
    app.add_wall('down', 3, 11)
    app.add_wall('down', 3, 13)
    app.add_wall('down', 3, 14)
    app.add_wall('right', 3, 2)
    app.add_wall('left', 3, 4)
    app.add_wall('right', 3, 5)
    app.add_wall('left', 3, 7)
    app.add_wall('right', 3, 8)
    app.add_wall('left', 3, 10)
    app.add_wall('right', 3, 11)
    app.add_wall('left', 3, 13)
    app.add_wall('right', 3, 14)
    app.mark_cell_to_fill(3, 2)
    app.mark_cell_to_fill(3, 5)
    app.mark_cell_to_fill(3, 8)
    app.mark_cell_to_fill(3, 11)
    app.mark_cell_to_fill(3, 14)
    app.save_environment_to_memory()

def for_task_18(app, input_value):
    # Задание: пройти уголок (вправо, затем вниз) и закрасить весь путь.
    # Сцена: поле 6x6; старт (1,1), финиш (6,5); путь идёт по ряду 1 до столбца 5 и вниз по столбцу 5; стены обрамляют его, отмечаются все клетки пути.
    app.clear_task()
    app.field(6, 6)
    app.robot.start_pos(1, 1)
    app.add_end_position(6, 5)
    app.add_wall('down', 1, 1)
    app.add_wall('down', 1, 2)
    app.add_wall('down', 1, 3)
    app.add_wall('down', 1, 4)
    app.add_wall('right', 1, 5)
    app.add_wall('left', 2, 5)
    app.add_wall('right', 2, 5)
    app.add_wall('left', 3, 5)
    app.add_wall('right', 3, 5)
    app.add_wall('left', 4, 5)
    app.add_wall('right', 4, 5)
    app.add_wall('left', 5, 5)
    app.add_wall('right', 5, 5)
    app.add_wall('left', 6, 5)
    app.add_wall('right', 6, 5)
    app.mark_cell_to_fill(1, 1)
    app.mark_cell_to_fill(1, 2)
    app.mark_cell_to_fill(1, 3)
    app.mark_cell_to_fill(1, 4)
    app.mark_cell_to_fill(1, 5)
    app.mark_cell_to_fill(2, 5)
    app.mark_cell_to_fill(3, 5)
    app.mark_cell_to_fill(4, 5)
    app.mark_cell_to_fill(5, 5)
    app.mark_cell_to_fill(6, 5)
    app.save_environment_to_memory()


def for_task_19(app, input_value):
    # Задание: закрасить рамку квадрата 6x6 внутри поля.
    # Сцена: поле 8x8; старт и финиш в (2,2); цикл по строкам и столбцам 2-7 отмечает клетки рамки.
    app.clear_task()
    app.field(8, 8)
    app.robot.start_pos(2, 2)
    app.add_end_position(2, 2)
    for i in range(2, 8):
        app.mark_cell_to_fill(2, i)
        app.mark_cell_to_fill(7, i)
        app.mark_cell_to_fill(i, 2)
        app.mark_cell_to_fill(i, 7)
    app.save_environment_to_memory()

def for_task_20(app, input_value):
    # Задание: пройти змейку по полю и закрасить крайние клетки рядов.
    # Сцена: поле 9x6; старт (1,1), финиш (9,6); в чётных рядах стены снизу у столбцов 2-6 и закрашивается (i,1), в нечётных — стены у столбцов 1-5 и закрашивается (i,6).
    app.clear_task()
    app.field(9, 6)
    app.robot.start_pos(1, 1)
    app.add_end_position(9, 6)
    for i in range(1, 10):
        if i % 2 == 0:
            for c in range(2, 7):
                app.add_wall('down', i, c)
            app.mark_cell_to_fill(i, 1)
        else:
            for c in range(1, 6):
                app.add_wall('down', i, c)
            app.mark_cell_to_fill(i, 6)
    app.save_environment_to_memory()

# Задания на условия If (if_tasks)
def if_task_1(app, input_value):
    # Задание: проверить условие и закрасить клетку (2,2), если справа стена.
    # Сцена: поле 3x3; старт и финиш в (2,2); с вероятностью 50% ставится стена справа и отмечается клетка.
    app.clear_task()
    app.field(3,3)
    app.robot.start_pos(2,2)
    app.add_end_position(2,2)
    if _if_pick(2)==0:
        app.add_wall('right',2,2)
        app.mark_cell_to_fill(2,2)
    app.save_environment_to_memory()

def if_task_2(app, input_value):
    # Задание: добраться до (2,2) и при наличии стены слева закрасить её.
    # Сцена: поле 3x5; старт (2,4), финиш (2,2); с вероятностью 70% ставится стена слева у (2,2) и клетка отмечается.
    app.clear_task()
    app.field(3,5)
    app.robot.start_pos(2,4)
    app.add_end_position(2,2)
    if _if_pick(2)==0:
        app.add_wall('left',2,2)
        app.mark_cell_to_fill(2,2)
    app.save_environment_to_memory()
    
def if_task_3(app, input_value):
    # Задание: если по обе стороны от центра есть стены — шагнуть вперёд, закрасить клетку и вернуться; если стена только с одной стороны — остаться на месте без закраски.
    # Сцена: поле 3x3; старт и финиш в (2,2); варианты: две стены (слева и справа) и закраска (1,2), либо ровно одна стена и закрашивать нечего.
    app.clear_task()
    app.field(3,3)
    app.robot.start_pos(2,2)
    app.add_end_position(2,2)
    v = _if_pick(3)
    if v==0:
        app.add_wall('left',2,2)
        app.add_wall('right',2,2)
        app.mark_cell_to_fill(1,2)
    elif v==1:
        app.add_wall('left',2,2)
    else:
        app.add_wall('right', 2, 2)
    app.save_environment_to_memory()

def if_task_4(app, input_value):
    # Задание: по положению стены выбрать направление движения к финишу.
    # Сцена: поле 3x3; старт (2,2); случайно стена слева (финиш (2,3)) или справа (финиш (2,1)).
   app.clear_task()
   app.field(3, 3)
   app.robot.start_pos(2,2)
   dir = _if_pick(2)
   if dir==0:
       app.add_wall('left',2,2)
       app.add_end_position(2,3)
   else:
       app.add_wall('right',2,2)
       app.add_end_position(2,1)
   
   app.save_environment_to_memory()

def if_task_5(app, input_value):
    # Задание: из случайной верхней клетки попасть в противоположную нижнюю.
    # Сцена: поле 2x2; случайный старт 1 или 2 и соответствующий финиш 4 или 3 (нумерация клеток подряд).
    """
    Задача 2 для if: Робот появляется в одной из верхних ячеек (1 или 2)
    и должен приехать в противоположную нижнюю ячейку (4 или 3 соответственно).
    """
    app.clear_task()
    app.field(2, 2)  # Создаем поле 2x2
    
    # Случайно выбираем начальную позицию (1 или 2 ячейка)
    start_cell = [1, 2][_if_pick(2)]
    if start_cell == 1:
        end_cell = 4  # Правая нижняя ячейка
    else:
        end_cell = 3  # Левая нижняя ячейка
    
    # Устанавливаем начальную позицию робота
    app.robot.start_pos(start_cell)
    
    # Устанавливаем конечную позицию
    app.add_end_position(end_cell)
    
    app.save_environment_to_memory()

def if_task_6(app, input_value):
    # Задание: определить, где стена у центра, и закрасить клетку с противоположной стороны.
    # Сцена: поле 5x5; старт (3,3); случайно выбирается одно из четырёх направлений: стена у соседней клетки, финиш и закраска с противоположной стороны.
    app.clear_task()
    app.field(5, 5)
    app.robot.start_pos(3, 3)
    rand = _if_pick(4) + 1
    if rand == 1:
        app.add_wall('down', 2, 3)
        app.add_end_position(4, 3)
        app.mark_cell_to_fill(4, 3)
    elif rand == 2:
        app.add_wall('up', 4, 3)
        app.add_end_position(2, 3)
        app.mark_cell_to_fill(2, 3)
    elif rand == 3:
        app.add_wall('right', 3, 2)
        app.add_end_position(3, 4)
        app.mark_cell_to_fill(3, 4)
    else:
        app.add_wall('left', 3, 4)
        app.add_end_position(3, 2)
        app.mark_cell_to_fill(3, 2)
    app.save_environment_to_memory()


def if_task_7(app, input_value):
    # Задание: закрасить клетку в направлении, где нет стены у центра.
    # Сцена: поле 3x3; старт (2,2); случайно выбирается один из четырёх вариантов: три стены вокруг центра, финиш и закраска в четвёртом направлении.
    app.clear_task()
    app.field(3, 3)
    rand = _if_pick(4) + 1
    if rand == 1:
        app.robot.start_pos(2,2)
        app.add_wall('up',2,2)
        app.add_wall('left',2,2)
        app.add_wall('down',2,2)
        app.add_end_position(2,3)
        app.mark_cell_to_fill(2,3)
    elif rand == 2:
        app.robot.start_pos(2,2)
        app.add_wall('up',2,2)
        app.add_wall('right',2,2)
        app.add_wall('down',2,2)
        app.add_end_position(2,1)
        app.mark_cell_to_fill(2,1)
    elif rand == 3:
        app.robot.start_pos(2,2)
        app.add_wall('down',2,2)
        app.add_wall('left',2,2)
        app.add_wall('right',2,2)
        app.add_end_position(1,2)
        app.mark_cell_to_fill(1,2)
    elif rand == 4:
        app.robot.start_pos(2,2)
        app.add_wall('up',2,2)
        app.add_wall('left',2,2)
        app.add_wall('right',2,2)
        app.add_end_position(3,2)
        app.mark_cell_to_fill(3,2)
                
    app.save_environment_to_memory()


def if_task_8(app, input_value):
    # Задание: из угла 2x2 выйти в противоположный угол, обходя две стены.
    # Сцена: поле 4x4; случайно выбираются старт (2,2), (2,3), (3,2) или (3,3), две стены в углу старта и противоположный финиш.
    app.clear_task()
    app.field(4, 4)
    rand = _if_pick(4) + 1
    if rand == 1:
        app.robot.start_pos(2,2)
        app.add_wall('up',2,2)
        app.add_wall('left',2,2)
        app.add_end_position(3,3)
    elif rand == 2:
        app.robot.start_pos(2,3)
        app.add_wall('up',2,3)
        app.add_wall('right',2,3)
        app.add_end_position(3,2)
    elif rand == 3:
        app.robot.start_pos(3,2)
        app.add_wall('down',3,2)
        app.add_wall('left',3,2)
        app.add_end_position(2,3)
    elif rand == 4:
        app.robot.start_pos(3,3)
        app.add_wall('down',3,3)
        app.add_wall('right',3,3)
        app.add_end_position(2,2)

    app.save_environment_to_memory()

def if_task_9(app, input_value): 
    # Задание: определить, какие стены стоят вокруг центра, и закрасить соответствующие клетки и центр.
    # Сцена: поле 5x5; старт и финиш в (3,3); каждая из четырёх стен появляется с вероятностью 50%, при этом отмечается клетка в этом направлении; в конце отмечается центр.
    app.clear_task()
    app.field(5, 5)
    app.robot.start_pos(3, 3)
    app.add_end_position(3, 3)
    v = _if_pick(16)
    if v & 1:
        app.add_wall('up', 2, 3)
        app.mark_cell_to_fill(2, 3)
    if v & 2:
        app.add_wall('down', 4, 3)
        app.mark_cell_to_fill(4, 3)
    if v & 4:
        app.add_wall('left', 3, 2)
        app.mark_cell_to_fill(3, 2)
    if v & 8:
        app.add_wall('right', 3, 4)
        app.mark_cell_to_fill(3, 4)
    app.mark_cell_to_fill(3, 3)
    app.save_environment_to_memory()

def if_task_10(app, input_value):
    # Задание: по стенам в двух случайных углах закрасить эти углы.
    # Сцена: поле 5x5; старт и финиш в (3,3); случайно выбираются два угла из (2,2), (2,4), (4,2), (4,4); у каждого ставятся две внешние стены и закрашивается угол.
    app.clear_task()
    app.field(5, 5)
    app.robot.start_pos(3, 3)
    corners = [(2,2), (2,4), (4,2), (4,4)]
    pair = [(0,1),(0,2),(0,3),(1,2),(1,3),(2,3)][_if_pick(6)]
    for k in pair:
        m, n = corners[k]
        if m < 3:
            app.add_wall('up', m, n)
        else:
            app.add_wall('down', m, n)
        if n < 3:
            app.add_wall('left', m, n)
        else:
            app.add_wall('right', m, n)
        app.mark_cell_to_fill(m, n)
    app.add_end_position(3, 3)
    app.save_environment_to_memory()

def if_task_11(app, input_value):
    # Задание: если стартовая клетка уже закрашена, закрасить клетку справа, иначе — клетку сверху; вернуться в центр.
    # Сцена: поле 3x3; старт и финиш (2,2); центр случайно уже закрашен; цель — (2,3) или (1,2).
    app.clear_task()
    app.field(3, 3)
    app.robot.start_pos(2, 2)
    app.add_end_position(2, 2)
    if _if_pick(2) == 0:
        app.add_filled_cell(2, 2)
        app.mark_cell_to_fill(2, 3)
    else:
        app.mark_cell_to_fill(1, 2)
    app.save_environment_to_memory()

def if_task_12(app, input_value):
    # Задание: робот находится слева, сверху или справа от клетки, которую надо закрасить; дойти до неё и закрасить.
    # Сцена: поле 2x3; цель и финиш (2,2); старт случайно (2,1), (1,2) или (2,3).
    app.clear_task()
    app.field(2, 3)
    app.robot.start_pos([4, 2, 6][_if_pick(3)])
    app.add_end_position(2, 2)
    app.mark_cell_to_fill(2, 2)
    app.add_wall('down', 1, 1)
    app.add_wall('down', 1, 3)
    app.add_wall('right', 1, 1)
    app.add_wall('left', 1, 3)
    app.save_environment_to_memory()

def if_task_13(app, input_value):
    # Задание: из центра коридора дойти до уже закрашенной клетки; она же — финиш.
    # Сцена: поле 1x3; старт (1,2); ровно одна из клеток (1,1) и (1,3) уже закрашена и является финишем.
    app.clear_task()
    app.field(1, 3)
    app.robot.start_pos(1, 2)
    side = [1, 3][_if_pick(2)]
    app.add_end_position(1, side)
    app.add_filled_cell(1, side)
    app.save_environment_to_memory()

def if_task_14(app, input_value):
    # Задание: пройти к клетке (2,3) и закрасить её, только если она находится в узком проходе — стены и сверху, и снизу.
    # Сцена: поле 3x5; старт (2,1), финиш (2,5); у клетки (2,3) случайно есть/нет стены сверху и снизу; клетка отмечается только при обеих стенах.
    app.clear_task()
    app.field(3, 5)
    app.robot.start_pos(2, 1)
    app.add_end_position(2, 5)
    v = _if_pick(4)
    top = bool(v & 1)
    bottom = bool(v & 2)
    if top:
        app.add_wall('up', 2, 3)
    if bottom:
        app.add_wall('down', 2, 3)
    if top and bottom:
        app.mark_cell_to_fill(2, 3)
    app.save_environment_to_memory()

def if_task_15(app, input_value):
    
    app.clear_task()
    app.field(2, 3)
    app.add_wall('down', 1, 1)
    app.add_wall('down', 1, 2) 
    if _if_pick(2) == 0:
        app.add_wall('left', 2, 3)
        app.add_end_position(2, 3)
        app.robot.start_pos(1, 1)
    else:
        app.add_wall('left', 1, 3)
        app.add_end_position(1, 3)
        app.robot.start_pos(2, 1)    
    app.save_environment_to_memory()

def if_task_16(app, input_value):
    # Задание: перейти по мосту: если клетка моста (2,4) ещё не закрашена — закрасить её, затем дойти до финиша.
    # Сцена: поле 3x7; старт (2,1), финиш (2,7); у моста (2,4) сверху и снизу стены; мост случайно уже закрашен или пуст.
    app.clear_task()
    app.field(3, 7)
    app.robot.start_pos(2, 1)
    app.add_end_position(2, 7)
    app.add_wall('up', 2, 4)
    app.add_wall('down', 2, 4)
    if _if_pick(2) == 0:
        app.add_wall('left', 2, 3)
        app.add_end_position(2, 3)
        app.robot.start_pos(1, 1)
    else:
        app.add_wall('left', 1, 3)
        app.add_end_position(1, 3)
        app.robot.start_pos(2, 1)  
    app.save_environment_to_memory()

def if_task_17(app, input_value):
    # Задание: если стартовая клетка уже закрашена или под ней есть стена — закрасить клетку справа и вернуться в центр.
    # Сцена: поле 3x4; старт и финиш (2,2); клетка (2,2) случайно уже закрашена; снизу от неё случайно есть стена; при любом из условий цель — (2,3).
    app.clear_task()
    app.field(7, 7)
    app.robot.start_pos(4, 3)
    app.add_end_position(4, 5)
    app.mark_cell_to_fill(4,5)
    if _if_pick(2) == 0:
        app.add_wall('right', 1, 3)
        app.add_wall('right', 2, 3)
        app.add_wall('right', 3, 3)
        app.add_wall('right', 4, 4)
        app.add_wall('up', 4, 4)
    else:
        app.add_wall('right', 5, 3)
        app.add_wall('right', 6, 3)
        app.add_wall('right', 7, 3)
        app.add_wall('right', 4, 4)
        app.add_wall('down', 4, 4)          
    app.save_environment_to_memory()

def if_task_18(app, input_value):
    # Задание: стены вокруг центра указывают диагональный маршрут: от стены сверху/снизу идти в противоположную сторону по вертикали, от стены слева/справа — по горизонтали; дойти до получившегося угла и закрасить клетку.
    # Сцена: поле 5x5; старт (3,3); случайно по одной стене из пар (сверху/снизу) и (слева/справа); цель и финиш — противоположный диагональный угол.
    app.clear_task()
    app.field(5, 5)
    app.robot.start_pos(3, 3)    
    if random.random()>0.5:
        app.add_end_position(4, 3)
        app.mark_cell_to_fill(4, 3)
        app.add_filled_cell(2, 3)
    else:
        app.add_end_position(2, 3)
        app.mark_cell_to_fill(2, 3)
        app.add_filled_cell(4, 3)       
    app.save_environment_to_memory()

def if_task_19(app, input_value):
    # Задание: пройти по коридору через две проверки; в каждой паре верхней и нижней клеток одна уже закрашена — закрасить пустую.
    # Сцена: поле 3x5; старт (2,1), финиш (2,5); у столбцов 2 и 4 случайно закрашена верхняя или нижняя клетка, противоположная отмечена.
    app.clear_task()
    app.field(3, 5)
    app.robot.start_pos(2, 1)
    app.add_end_position(2, 5)
    v = _if_pick(4)
    for c in (2, 4):
        if v & 1:
            app.add_filled_cell(1, c)
            app.mark_cell_to_fill(3, c)
        else:
            app.add_filled_cell(3, c)
            app.mark_cell_to_fill(1, c)
        v >>= 1
    app.save_environment_to_memory()

def if_task_20(app, input_value):
    # Задание: если над центром стена — пройти вправо и закрасить дальнюю клетку, иначе — пройти влево и закрасить её.
    # Сцена: поле 5x5; старт (3,3); случайно стена над центром или под ним; финиш и цель — (3,5) или (3,1).
    app.clear_task()
    app.field(5, 5)
    app.robot.start_pos(3, 3)
    if _if_pick(2) == 0:
        app.add_wall('up', 3, 3)
        app.add_end_position(3, 5)
        app.mark_cell_to_fill(3, 5)
    else:
        app.add_wall('down', 3, 3)
        app.add_end_position(3, 1)
        app.mark_cell_to_fill(3, 1)
    app.save_environment_to_memory()





# Задания на сложные условия (cif_tasks)
def cif_task_1(app, input_value):
    # Задание: двигаться по коридору и закрашивать клетки, где сверху есть стена.
    # Сцена: поле 3 x (длина+1); длина коридора случайна 2-9; старт (2,2), финиш (2,длина); стена справа у конца; цикл по столбцам 3..длина ставит верхнюю стену и отмечает клетку с вероятностью 50%.
    app.clear_task()
    corridor_length = random.randint(2, 9)
    required_width = 1 + corridor_length
    app.field(3, required_width)  
    app.robot.start_pos(2, 2)  # m=3, n=2
    app.add_end_position(2,corridor_length)
    app.add_wall('right',2,corridor_length)
    for i in range(3,corridor_length+1):
        if random.random() < 0.5:  # 50% шанс на выполнение команды
            # Добавляем верхнюю стену коридора
            app.add_wall('up', 2,  i)
            app.mark_cell_to_fill(2, i)           
    app.save_environment_to_memory()

def cif_task_2(app, input_value):
    # Задание: двигаться по коридору и закрашивать клетки со стеной сверху или снизу.
    # Сцена: поле 3 x (длина+1); длина 2-9; старт (2,2), финиш (2,длина); стена справа у конца; цикл по столбцам 3..длина случайно ставит верхнюю или нижнюю стену и отмечает клетку с вероятностью 50%.
    app.clear_task()
    corridor_length = random.randint(2, 9)
    required_width = 1 + corridor_length
    app.field(3, required_width)  
    app.robot.start_pos(2, 2)
    app.add_end_position(2, corridor_length)
    app.add_wall('right', 2, corridor_length)
    
    for i in range(3, corridor_length+1):
        if random.random() < 0.5:  # 50% шанс на выполнение команды
            # Случайно выбираем верхнюю или нижнюю стену
            wall_position = random.choice(['up', 'down'])
            app.add_wall(wall_position, 2, i)
            app.mark_cell_to_fill(2,  i)
            
    app.save_environment_to_memory()
   

def cif_task_3(app, input_value):
    # Задание: закрашивать клетки, у которых есть и верхняя, и нижняя стена.
    # Сцена: поле 3 x (длина+1); длина 2-9; старт (2,1), финиш (2,длина); стена справа у конца; цикл по столбцам 1..длина-1 с вероятностью 70% ставит верхнюю и нижнюю стены, клетка отмечается при обеих стенах.
    app.clear_task()
    corridor_length = random.randint(2, 9)
    required_width = 1 + corridor_length
    app.field(3, required_width)  
    app.robot.start_pos(2, 1)
    app.add_end_position(2, corridor_length)
    app.add_wall('right', 2, corridor_length)
    
    for i in range(1, corridor_length):
        has_up_wall = random.random() < 0.7    # 50% шанс на верхнюю стену
        has_down_wall = random.random() < 0.7   # 50% шанс на нижнюю стену
        
        # Добавляем стены если они выпали
        if has_up_wall:
            app.add_wall('up', 2, 1 + i)
        if has_down_wall:
            app.add_wall('down', 2, 1 + i)
            
        # Закрашиваем клетку только если есть обе стены
        if has_up_wall and has_down_wall:
            app.mark_cell_to_fill(2, 1 + i)
            
    app.save_environment_to_memory()
    

def cif_task_4(app, input_value):
    # Задание: двигаться вниз по столбцу и закрашивать клетки слева при отсутствии стены слева.
    # Сцена: поле (rand+2)x5, rand 3-9; старт (2,3), финиш (rand+1,3); стена снизу у финиша; цикл по рядам 3..rand+1 ставит стену слева (с вероятностью 0.6) или закрашивает клетку слева.
    app.clear_task()
    rand = random.randint(3,9)
    app.field(rand+2,5)
    app.robot.start_pos(2,3)
    app.add_end_position(rand+1,3)
    app.add_wall('down',rand+1,3)
    for i in range(3,rand+2):
        if random.random()>0.4:
            app.add_wall('left',i,3)
        else:
            app.mark_cell_to_fill(i,2)


    app.save_environment_to_memory()

def cif_task_5(app, input_value):
    # Задание: двигаться вниз и закрашивать клетки слева/справа, если там нет стены.
    # Сцена: поле (rand+2)x5, rand 3-9; старт (2,3), финиш (rand+1,3); стена снизу у финиша; цикл по рядам 3..rand+1 независимо обрабатывает левую и правую стороны.
    app.clear_task()
    rand = random.randint(3,9)
    app.field(rand+2,5)
    app.robot.start_pos(2,3)
    app.add_end_position(rand+1,3)
    app.add_wall('down',rand+1,3)
    for i in range(3,rand+2):
        if random.random()>0.4:
            app.add_wall('left',i,3)
        else:
            app.mark_cell_to_fill(i,2)
        if random.random()>0.4:
            app.add_wall('right',i,3)
        else:
            app.mark_cell_to_fill(i,4)


    app.save_environment_to_memory()

def cif_task_6(app, input_value):
    # Задание: по случайной стене слева или справа закрасить противоположную сторону.
    # Сцена: поле (rand+2)x5, rand 3-9; старт (2,3), финиш (rand+1,3); стена снизу у финиша; цикл по рядам 3..rand+1: если ставится левая стена, закрашивается клетка справа, и наоборот.
    app.clear_task()
    rand = random.randint(3,9)
    app.field(rand+2,5)
    app.robot.start_pos(2,3)
    app.add_end_position(rand+1,3)
    app.add_wall('down',rand+1,3)
    for i in range(3,rand+2):
        if random.random()>0.4:
            app.add_wall('left',i,3)
            app.mark_cell_to_fill(i,4)
        else:            
            app.add_wall('right',i,3)        
            app.mark_cell_to_fill(i,2)


    app.save_environment_to_memory()

def cif_task_7(app, input_value):
    # Задание: выбирать, какую сторону закрасить, по наличию одной или двух стен.
    # Сцена: поле (rand+2)x5, rand 3-9; старт (2,3), финиш (rand+1,3); стена снизу у финиша; цикл по рядам 3..rand+1: одна из стен и закраска противоположной стороны, либо обе стены и закраска самой клетки.
    app.clear_task()
    rand = random.randint(3,9)
    app.field(rand+2,5)
    app.robot.start_pos(2,3)
    app.add_end_position(rand+1,3)
    app.add_wall('down',rand+1,3)
    for i in range(3,rand+2):
        if random.random()>0.4:
            if random.random()>0.4:
                app.add_wall('left',i,3)
                app.mark_cell_to_fill(i,4)
            else:            
                app.add_wall('right',i,3)        
                app.mark_cell_to_fill(i,2)
        else:
            app.add_wall('left',i,3)
            app.add_wall('right',i,3) 
            app.mark_cell_to_fill(i,3)
    app.save_environment_to_memory()

def cif_task_8(app, input_value):
    # Задание: пройти по диагонали квадрата из одного угла в противоположный.
    # Сцена: поле rand x rand, rand 2-9; случайно выбирается направление: из (1,1) в (rand,rand) или наоборот; стен и закрашиваемых клеток нет.
    app.clear_task()
    rand = random.randint(2,9)
    app.field(rand, rand)  # Создаем поле 2x2
    if random.random()>0.5:
        app.robot.start_pos(1,1)
        app.add_end_position(rand,rand)
    else:
        app.robot.start_pos(rand,rand)
        app.add_end_position(1,1)
    
    app.save_environment_to_memory()

def cif_task_9(app, input_value):
    # Задание: дойти до финиша по угловому коридору, построенному стенами.
    # Сцена: поле 9x13; случайные a 2-7, b 2-5 и направление left/right; старт (9,7), финиш (9-a, 7-b) или (9-a, 7+b); циклы ставят стены коридора.
    app.clear_task()
    a = random.randint(2,7)
    b = random.randint(2,5)
    app.field(9,13)
    dir = random.choice(['left', 'right']) 
    app.robot.start_pos(9,7)
    if dir=='left':        
        app.add_end_position(9-a,7-b)
        for i in range(7-b,7):
            app.add_wall('up',9-a,i) 
            app.add_wall('down',9-a,i)
        for i in range(10-a,10):
            app.add_wall('left',i,7)
            app.add_wall('right',i,7)
        app.add_wall('up',9-a,7)
        app.add_wall('right',9-a,7)
        app.add_wall('left',9-a,7-b)
    else:        
        app.add_end_position(9-a,7+b)
        for i in range(8,7+b+1):
            app.add_wall('up',9-a,i) 
            app.add_wall('down',9-a,i)
        for i in range(10-a,10):
            app.add_wall('left',i,7)
            app.add_wall('right',i,7)
        app.add_wall('up',9-a,7)
        app.add_wall('right',9-a,7+b)
        app.add_wall('left',9-a,7)
    app.save_environment_to_memory()


def cif_task_10(app, input_value):
    # Задание: сравнить две длины стен и прийти к более длинной стороне.
    # Сцена: поле 9x4; случайные a и b (2-7, не равны); старт (2,2); циклы ставят стены слева у столбца 2 на длину a и справа у столбца 3 на длину b; финиш на строке max(a,b)+1 у более длинной стены.
    app.clear_task()
    a=0
    b=0
    while a==b:
        a=random.randint(2,7)
        b=random.randint(2,7)
    maximum = max(a,b)
    app.field(9,4)
    app.robot.start_pos(2,2)
    for i in range(2,a+2):
        app.add_wall('left',i,2)
    for i in range(2,b+2):
        app.add_wall('right',i,3)
    if a>b:
        app.add_end_position(maximum+1,2)
    else:
        app.add_end_position(maximum+1,3)
    app.save_environment_to_memory()

def cif_task_11(app, input_value):
    # Задание: дойти из правого верхнего угла в левую нижнюю клетку, закрашивая все клетки над ступеньками.
    # Сцена: поле 5x6; старт (1,6), финиш (5,1); ступеньки — случайные стены между строками в столбцах 2-5; клетка над каждой ступенькой отмечается для закраски.
    app.clear_task()
    app.field(5, 6)
    app.robot.start_pos(1, 6)
    app.add_end_position(5, 1)
    steps = 0
    for r in range(1, 5):
        for c in range(2, 6):
            if random.random() < 0.3:
                app.add_wall('down', r, c)
                app.mark_cell_to_fill(r, c)
                steps += 1
    if steps == 0:
        r = random.randint(1, 4)
        c = random.randint(2, 5)
        app.add_wall('down', r, c)
        app.mark_cell_to_fill(r, c)
    app.save_environment_to_memory()

def cif_task_12(app, input_value):
    # Задание: если первая клетка ряда уже закрашена — закрасить весь ряд, иначе пройти ряд без закраски.
    # Сцена: поле 5x7; старт (1,1), финиш (5,7); случайно выбранные ряды отмечены закрашенной клеткой в столбце 1; остальные клетки такого ряда нужно закрасить.
    app.clear_task()
    app.field(5, 7)
    app.robot.start_pos(1, 1)
    app.add_end_position(5, 7)
    seeded = [random.random() < 0.5 for _ in range(5)]
    if not any(seeded):
        seeded[random.randrange(5)] = True
    for r in range(5):
        if seeded[r]:
            app.add_filled_cell(r + 1, 1)
            for c in range(2, 8):
                app.mark_cell_to_fill(r + 1, c)
    app.save_environment_to_memory()

# Задания на циклы While (while_tasks)
def while_task_1(app, input_value):
    # Задание: пройти по горизонтальному коридору случайной длины.
    # Сцена: поле 5 x (длина+2); длина 2-7; старт (3,2), финиш (3,длина+1); стены слева/справа и сверху/снизу вдоль коридора.
    app.clear_task()
    corridor_length = random.randint(2, 7)
    required_width = 2 + corridor_length
    app.field(5, required_width)  
    app.robot.start_pos(3, 2)  # m=3, n=2
    app.add_end_position(3,2+corridor_length-1)
    app.add_wall('left', 3,2)
    app.add_wall('right',3,2+corridor_length-1)
    # Добавляем стены для формирования коридора
    for i in range(corridor_length ):   
        # Ставим стены сверху и снизу
        app.add_wall('up',3, 2+i)        
        app.add_wall('down',3, 2+i)
    app.save_environment_to_memory()

def while_task_2(app, input_value):
    # Задание: пройти по горизонтальному коридору и закрасить его клетки, кроме последней.
    # Сцена: поле 5 x (длина+2); длина 2-7; старт (3,2), финиш (3,длина+1); циклы строят стены коридора и отмечают клетки (3,2)-(3,длина).
    app.clear_task()
    corridor_length = random.randint(2, 7)
    required_width = 2 + corridor_length
    app.field(5, required_width)  
    app.robot.start_pos(3, 2)  # m=3, n=2
    app.add_end_position(3,2+corridor_length-1)
    app.add_wall('left', 3,2)
    app.add_wall('right',3,2+corridor_length-1)
    # Добавляем стены для формирования коридора
    for i in range(corridor_length):    
        # Ставим стены сверху и снизу
        app.add_wall('up',3, 2+i)
        app.add_wall('down',3, 2+i)
    for i in range(corridor_length-1):   
        # Отмечаем клетки для закраски
        app.mark_cell_to_fill(3,2+i)
        
    app.save_environment_to_memory()

def while_task_3(app, input_value):
    # Задание: пройти по горизонтальному коридору и закрасить его клетки, кроме первой.
    # Сцена: поле 5 x (длина+2); длина 2-7; старт (3,2), финиш (3,длина+1); циклы строят стены коридора и отмечают клетки (3,3)-(3,длина+1).
    app.clear_task()
    corridor_length = random.randint(2, 7)
    required_width = 2 + corridor_length
    app.field(5, required_width)  
    app.robot.start_pos(3, 2)  # m=3, n=2
    app.add_end_position(3,2+corridor_length-1)
    app.add_wall('left', 3,2)
    app.add_wall('right',3,2+corridor_length-1)
    # Добавляем стены для формирования коридора
    for i in range(corridor_length ):    
        # Ставим стены сверху и снизу
        app.add_wall('up',3, 2+i)        
        app.add_wall('down',3, 2+i)
    for i in range(3,corridor_length+2):               
        app.mark_cell_to_fill(3,i)
        
    app.save_environment_to_memory()    

def while_task_4(app, input_value):
    # Задание: пройти по горизонтальному коридору и закрасить все его клетки.
    # Сцена: поле 5 x (длина+2); длина 2-7; старт (3,2), финиш (3,длина+1); циклы строят стены коридора и отмечают клетки (3,2)-(3,длина+1).
    app.clear_task()
    corridor_length = random.randint(2, 7)
    required_width = 2 + corridor_length
    app.field(5, required_width)  
    app.robot.start_pos(3, 2)  # m=3, n=2
    app.add_end_position(3,2+corridor_length-1)
    app.add_wall('left', 3,2)
    app.add_wall('right',3,2+corridor_length-1)
    # Добавляем стены для формирования коридора
    for i in range(corridor_length ):    
        # Ставим стены сверху и снизу
        app.add_wall('up',3, 2+i)        
        app.add_wall('down',3, 2+i)
    for i in range(2,corridor_length+2):               
        app.mark_cell_to_fill(3,i)
        
    app.save_environment_to_memory()

def while_task_5(app, input_value):
    # Задание: закрасить главную диагональ квадрата.
    # Сцена: поле (длина+1)x(длина+1); длина 2-9; старт (1,1), финиш (длина+1,длина+1); цикл отмечает клетки (i+1,i+1) для i=1..длина.
    app.clear_task()
    length = random.randint(2, 9)
    app.field(length+1, length+1)
    app.robot.start_pos(1,1)
    app.add_end_position(length+1,length+1)
    for i in range(1,length+1):
        app.mark_cell_to_fill(i+1,i+1)
    app.save_environment_to_memory()

def while_task_6(app, input_value):
    # Задание: закрасить периметр квадрата.
    # Сцена: поле длина x длина; длина 2-9; старт и финиш в (1,1); цикл отмечает клетки всех четырёх сторон.
    app.clear_task()
    length = random.randint(2, 9)
    app.field(length, length)
    app.robot.start_pos(1, 1)
    app.add_end_position(1,1)
    for i in range(1,length+1):
        app.mark_cell_to_fill(i,1)
        app.mark_cell_to_fill(1,i)
        app.mark_cell_to_fill(i,length)
        app.mark_cell_to_fill(length,i)
    app.save_environment_to_memory()

def while_task_7(app, input_value):
    # Задание: пройти по верхнему ряду до стены.
    # Сцена: поле 3 x (a+4); a 2-7; старт (1,1), финиш (1,a+1); цикл ставит нижние стены под клетками (1,1)-(1,a).
    app.clear_task()
    a=random.randint(2, 7)    
    app.field(3, a+4)
    app.robot.start_pos(1,1)
    app.add_end_position(1,a+1)
    for i in range(1,a+1):
        app.add_wall("down", 1, i)
    app.save_environment_to_memory()

def while_task_8(app, input_value):
    # Задание: пройти коридор-зигзаг (вправо, вниз, снова вправо) и закрасить весь коридор.
    # Сцена: поле (bottom+1) x (c2+1); случайные размеры a, b, c; коридор состоит из трёх отрезков; циклы ставят стены по краям и отмечают клетки.
    app.clear_task()
    a = random.randint(3, 6)
    b = random.randint(3, 5)
    c = random.randint(3, 6)
    left = 2
    top = 2
    c1 = left + a - 1
    c2 = c1 + c - 1
    bottom = top + b - 1
    app.field(bottom + 1, c2 + 1)
    app.robot.start_pos(top, left)
    app.add_end_position(bottom, c2)
    app.add_wall('left', top, left)
    for col in range(left, c1 + 1):
        app.add_wall('up', top, col)
        app.mark_cell_to_fill(top, col)
        if col < c1:
            app.add_wall('down', top, col)
    for r in range(top, bottom + 1):
        app.mark_cell_to_fill(r, c1)
        if r < bottom:
            app.add_wall('right', r, c1)
        if r > top:
            app.add_wall('left', r, c1)
    for col in range(c1, c2 + 1):
        app.add_wall('down', bottom, col)
        app.mark_cell_to_fill(bottom, col)
        if col > c1:
            app.add_wall('up', bottom, col)
    app.add_wall('right', bottom, c2)
    app.save_environment_to_memory()

def while_task_9(app, input_value):   
    # Задание: пройти по вертикальному проходу и закрасить пары клеток.
    # Сцена: поле 9x9; старт (9,1), финиш (9,b+1); случайные a и b 2-7; цикл по строкам снизу вверх отмечает клетки (9-i,b) и (9-i,b+1) и ставит стену справа.
    a = random.randint(2, 7)  
    b = random.randint(2, 7)
    app.field(9, 9)
    app.robot.start_pos(9, 1)
    app.add_end_position(9, b+1)
    for i in range(0,a):
        app.mark_cell_to_fill(9-i, b)
        app.mark_cell_to_fill(9-i, b+1)
        app.add_wall('right',9-i,b)
    app.save_environment_to_memory()


def while_task_10(app, input_value):
    # Задание: обойти блок стен сверху и закрасить путь вокруг него.
    # Сцена: поле 8 x n; случайные h, w, c0; старт (8,1), финиш (8,n); циклы ставят стены блока и отмечают клетки слева/справа и сверху от него.
    app.clear_task()
    m = 8
    h = random.randint(2, 4)
    w = random.randint(2, 4)
    c0 = random.randint(3, 5)
    n = c0 + w + 2
    app.field(m, n)
    app.robot.start_pos(m, 1)
    app.add_end_position(m, n)
    top = m - h + 1
    for r in range(top, m + 1):
        app.add_wall('left', r, c0)
        app.add_wall('right', r, c0 + w - 1)
    for c in range(c0, c0 + w):
        app.add_wall('up', top, c)
    for r in range(top - 1, m + 1):
        app.mark_cell_to_fill(r, c0 - 1)
        app.mark_cell_to_fill(r, c0 + w)
    for c in range(c0, c0 + w):
        app.mark_cell_to_fill(top - 1, c)
    app.save_environment_to_memory()

def while_task_11(app, input_value):    
    # Задание: провести робота из (2,2) в (a+2,b+2), где уже закрашены верхний ряд и правый столбец.
    # Сцена: поле (a+4)x(b+4); случайные a, b 2-7; клетки (2,2)-(2,b+1) и (2,b+2)-(a+1,b+2) закрашены с самого начала.
    app.clear_task()
    a = random.randint(2, 7)  
    b = random.randint(2, 7)    
    app.field(a+4, b+4)    
    app.robot.start_pos(2,2)
    app.add_end_position(a+2,b+2)    
    for i in range(2,b+2):
        app.add_filled_cell(2,i)
    for i in range(2,a+2):
        app.add_filled_cell(i,b+2)           
    app.save_environment_to_memory()

def while_task_12(app, input_value):
    # Задание: пройти по коридору с нишами и закрасить каждую нишу.
    # Сцена: поле 4 x w, где w=2k+1, k 2-6; старт (3,1), финиш (3,w); циклы ставят стены коридора и ниш, отмечают ниши в чётных столбцах ряда 2.
    app.clear_task()
    k = random.randint(2, 6)
    w = 2 * k + 1
    app.field(4, w)
    app.robot.start_pos(3, 1)
    app.add_end_position(3, w)
    for c in range(1, w + 1):
        app.add_wall('down', 3, c)
        if c % 2 == 1:
            app.add_wall('up', 3, c)
    for c in range(2, w, 2):
        app.mark_cell_to_fill(2, c)
        app.add_wall('up', 2, c)
        app.add_wall('left', 2, c)
        app.add_wall('right', 2, c)
    app.save_environment_to_memory()

def while_task_13(app, input_value):
    # Задание: спуститься по лестнице к домику, закрашивая клетки на ступеньках.
    # Сцена: поле (k+2)x(k+1), k случайно 2-6 — число ступенек; старт (1,1), финиш (k+1,k);
    # под каждой ступенькой (i,i) стоит стена, дополнительная стена под (1,2);
    # закрасить клетки (1,1)…(k,k).
    app.clear_task()
    k = random.randint(2, 6)  # количество ступенек
    app.field(k + 2, k + 2)
    app.robot.start_pos(1, 1)
    app.add_end_position(k + 1, k+1)
    for i in range(1, k + 1):
        app.add_wall('down', i, i)
        app.mark_cell_to_fill(i, i)    
    app.save_environment_to_memory()

def while_task_14(app, input_value):
    # Задание: пройти коридор-подкову (вниз, вправо, вверх) и закрасить весь коридор.
    # Сцена: поле (a+3)x(b+4); случайные a 2-5, b 2-6; старт (2,2), финиш (2,b+3); циклы ставят стены и отмечают клетки левого, нижнего и правого отрезков.
    app.clear_task()
    a = random.randint(2, 5)
    b = random.randint(2, 6)
    rows = a + 3
    cols = b + 4
    app.field(rows, cols)
    app.robot.start_pos(2, 2)
    app.add_end_position(2, 2 + b + 1)
    app.add_wall('up', 2, 2)
    app.add_wall('up', 2, b + 3)
    for r in range(2, a + 2):
        app.add_wall('left', r, 2)
        app.add_wall('right', r, 2)
        app.add_wall('left', r, b + 3)
        app.add_wall('right', r, b + 3)
    for c in range(3, b + 3):
        app.add_wall('up', a + 2, c)
    for c in range(2, b + 4):
        app.add_wall('down', a + 2, c)
    app.add_wall('left', a + 2, 2)
    app.add_wall('right', a + 2, b + 3)
    for r in range(2, a + 3):
        app.mark_cell_to_fill(r, 2)
        app.mark_cell_to_fill(r, b + 3)
    for c in range(2, b + 4):
        app.mark_cell_to_fill(a + 2, c)
    app.save_environment_to_memory()

def while_task_15(app, input_value):
    # Задание: пройти по коридору, найти уже закрашенную клетку и закрасить все клетки после неё до конца.
    # Сцена: поле 1 x n, n случайно 5-9; старт (1,1), финиш (1,n);
    # уже закрашенная клетка стоит в случайном месте (1,p), p 2..n-1;
    # закрасить клетки (1,p+1)…(1,n).
    app.clear_task()
    n = random.randint(5, 9)       # длина коридора
    p = random.randint(2, n - 1)   # положение уже закрашенной клетки
    app.field(1, n)
    app.robot.start_pos(1, 1)
    app.add_end_position(1, n)
    app.add_filled_cell(1, p)
    for c in range(p + 1, n + 1):
        app.mark_cell_to_fill(1, c)
    app.save_environment_to_memory()

def while_task_16(app, input_value):   
    # Задание: пройти из (1,1) в (8,9), найдя проход в горизонтальной стене.
    # Сцена: поле 8x9; случайные a 1-4, b 2-8; циклы ставят стены снизу у ряда a слева и справа от столбца b, оставляя проход в столбце b.
    a=random.randint(1, 4)
    b=random.randint(2,8)    
    app.field(8, 9)
    app.robot.start_pos(1, 1)
    app.add_end_position(8,9)
    for i in range(1,b):
        app.add_wall("down", a, i)
    for i in range(b + 1,10):
        app.add_wall("down", a, i)
    

    app.save_environment_to_memory()


def while_task_17(app, input_value):
    # Задание: пройти влево по ряду и закрасить клетки над стеной.
    # Сцена: поле 5 x (a+4); случайные a 2-7, b 1-a; старт (3,b+2), финиш (3,2); цикл ставит нижние стены и отмечает клетки (3,3)-(3,a+2).
    app.clear_task()
    a=random.randint(2, 7)
    b=random.randint(1,a)
    app.field(5, a+4)
    app.robot.start_pos(3,b+2)
    app.add_end_position(3,2)
    for i in range(3,a+3):
        app.add_wall("down", 3, i)
        app.mark_cell_to_fill(3,i)


    app.save_environment_to_memory()


def while_task_18(app, input_value):
    # Задание «Крест»: робот стоит в центре (центр уже закрашен), нужно закрасить все четыре луча и вернуться в центр.
    # Сцена: квадратное поле (2a+1)x(2a+1), a случайно 2-4; старт и финиш в центре;
    # центр уже закрашен и служит ориентиром; закрашиваются все клетки средней строки и среднего столбца, кроме центра.
    app.clear_task()
    a = random.randint(2, 4)
    size = 2 * a + 1
    center = a + 1
    app.field(size, size)
    app.robot.start_pos(center, center)
    app.add_end_position(center, center)
    app.add_filled_cell(center, center)
    for c in range(1, center):
        app.mark_cell_to_fill(center, c)
    for c in range(center + 1, size + 1):
        app.mark_cell_to_fill(center, c)
    for r in range(1, center):
        app.mark_cell_to_fill(r, center)
    for r in range(center + 1, size + 1):
        app.mark_cell_to_fill(r, center)
    app.save_environment_to_memory()

def while_task_19(app, input_value):
    # Задание: пройти к финишу вдоль стены, закрасив клетки ряда 3.
    # Сцена: поле 5 x (a+3); a 2-7; старт (3,2), финиш (3,a+1); цикл ставит стены справа у клеток (3,2)-(3,a) и отмечает эти клетки.
    app.clear_task()
    a=random.randint(2, 7)
    app.field(5, a+3)
    app.robot.start_pos(3,2)
    app.add_end_position(3,a+1)
    for i in range(2,a+1):
        app.add_wall('right',3,i)
        app.mark_cell_to_fill(3,i)
    
    app.save_environment_to_memory()


def while_task_20(app, input_value):
    # Задание: пройти спиральный коридор к центру и закрасить весь коридор.
    # Сцена: поле n x n, n случайно 5, 7 или 9; старт (1,1); для каждого размера заданы свои стены, финиш и клетки для закраски.
    app.clear_task()
    n = 5 + 2 * random.randint(0, 2)  # 5, 7 или 9
    app.field(n, n)
    app.robot.start_pos(1, 1)
    if n == 5:
        app.add_end_position(3, 3)
        app.add_wall('down', 1, 1)
        app.add_wall('down', 1, 2)
        app.add_wall('down', 1, 3)
        app.add_wall('down', 1, 4)
        app.add_wall('left', 2, 5)
        app.add_wall('up', 3, 1)
        app.add_wall('up', 3, 2)
        app.add_wall('down', 3, 2)
        app.add_wall('up', 3, 3)
        app.add_wall('down', 3, 3)
        app.add_wall('right', 3, 3)
        app.add_wall('left', 3, 5)
        app.add_wall('right', 4, 1)
        app.add_wall('left', 4, 5)
        app.add_wall('up', 5, 2)
        app.add_wall('up', 5, 3)
        app.add_wall('up', 5, 4)
        for c in range(1, 6):
            app.mark_cell_to_fill(1, c)
            app.mark_cell_to_fill(5, c)
        app.mark_cell_to_fill(2, 5)
        app.mark_cell_to_fill(3, 1)
        app.mark_cell_to_fill(3, 2)
        app.mark_cell_to_fill(3, 3)
        app.mark_cell_to_fill(3, 5)
        app.mark_cell_to_fill(4, 1)
        app.mark_cell_to_fill(4, 5)
    elif n == 7:
        app.add_end_position(5, 3)
        app.add_wall('down', 1, 1)
        app.add_wall('down', 1, 2)
        app.add_wall('down', 1, 3)
        app.add_wall('down', 1, 4)
        app.add_wall('down', 1, 5)
        app.add_wall('down', 1, 6)
        app.add_wall('left', 2, 7)
        app.add_wall('up', 3, 1)
        app.add_wall('up', 3, 2)
        app.add_wall('down', 3, 2)
        app.add_wall('up', 3, 3)
        app.add_wall('down', 3, 3)
        app.add_wall('up', 3, 4)
        app.add_wall('down', 3, 4)
        app.add_wall('up', 3, 5)
        app.add_wall('right', 3, 5)
        app.add_wall('left', 3, 7)
        app.add_wall('right', 4, 1)
        app.add_wall('left', 4, 5)
        app.add_wall('right', 4, 5)
        app.add_wall('left', 4, 7)
        app.add_wall('right', 5, 1)
        app.add_wall('up', 5, 3)
        app.add_wall('down', 5, 3)
        app.add_wall('left', 5, 3)
        app.add_wall('up', 5, 4)
        app.add_wall('down', 5, 4)
        app.add_wall('down', 5, 5)
        app.add_wall('right', 5, 5)
        app.add_wall('left', 5, 7)
        app.add_wall('right', 6, 1)
        app.add_wall('left', 6, 7)
        app.add_wall('up', 7, 2)
        app.add_wall('up', 7, 3)
        app.add_wall('up', 7, 4)
        app.add_wall('up', 7, 5)
        app.add_wall('up', 7, 6)
        for c in range(1, 8):
            app.mark_cell_to_fill(1, c)
            app.mark_cell_to_fill(7, c)
        app.mark_cell_to_fill(2, 7)
        for c in range(1, 6):
            app.mark_cell_to_fill(3, c)
        app.mark_cell_to_fill(3, 7)
        app.mark_cell_to_fill(4, 1)
        app.mark_cell_to_fill(4, 5)
        app.mark_cell_to_fill(4, 7)
        app.mark_cell_to_fill(5, 1)
        app.mark_cell_to_fill(5, 3)
        app.mark_cell_to_fill(5, 4)
        app.mark_cell_to_fill(5, 5)
        app.mark_cell_to_fill(5, 7)
        app.mark_cell_to_fill(6, 1)
        app.mark_cell_to_fill(6, 7)
    else:
        app.add_end_position(5, 5)
        app.add_wall('down', 1, 1)
        app.add_wall('down', 1, 2)
        app.add_wall('down', 1, 3)
        app.add_wall('down', 1, 4)
        app.add_wall('down', 1, 5)
        app.add_wall('down', 1, 6)
        app.add_wall('down', 1, 7)
        app.add_wall('down', 1, 8)
        app.add_wall('left', 2, 9)
        app.add_wall('up', 3, 1)
        app.add_wall('up', 3, 2)
        app.add_wall('down', 3, 2)
        app.add_wall('up', 3, 3)
        app.add_wall('down', 3, 3)
        app.add_wall('up', 3, 4)
        app.add_wall('down', 3, 4)
        app.add_wall('up', 3, 5)
        app.add_wall('down', 3, 5)
        app.add_wall('up', 3, 6)
        app.add_wall('down', 3, 6)
        app.add_wall('up', 3, 7)
        app.add_wall('right', 3, 7)
        app.add_wall('left', 3, 9)
        app.add_wall('right', 4, 1)
        app.add_wall('left', 4, 7)
        app.add_wall('right', 4, 7)
        app.add_wall('left', 4, 9)
        app.add_wall('right', 5, 1)
        app.add_wall('up', 5, 3)
        app.add_wall('left', 5, 3)
        app.add_wall('up', 5, 4)
        app.add_wall('down', 5, 4)
        app.add_wall('up', 5, 5)
        app.add_wall('down', 5, 5)
        app.add_wall('right', 5, 5)
        app.add_wall('left', 5, 7)
        app.add_wall('right', 5, 7)
        app.add_wall('left', 5, 9)
        app.add_wall('right', 6, 1)
        app.add_wall('left', 6, 3)
        app.add_wall('right', 6, 3)
        app.add_wall('left', 6, 7)
        app.add_wall('right', 6, 7)
        app.add_wall('left', 6, 9)
        app.add_wall('right', 7, 1)
        app.add_wall('down', 7, 3)
        app.add_wall('left', 7, 3)
        app.add_wall('up', 7, 4)
        app.add_wall('down', 7, 4)
        app.add_wall('up', 7, 5)
        app.add_wall('down', 7, 5)
        app.add_wall('up', 7, 6)
        app.add_wall('down', 7, 6)
        app.add_wall('down', 7, 7)
        app.add_wall('right', 7, 7)
        app.add_wall('left', 7, 9)
        app.add_wall('right', 8, 1)
        app.add_wall('left', 8, 9)
        app.add_wall('up', 9, 2)
        app.add_wall('up', 9, 3)
        app.add_wall('up', 9, 4)
        app.add_wall('up', 9, 5)
        app.add_wall('up', 9, 6)
        app.add_wall('up', 9, 7)
        app.add_wall('up', 9, 8)
        for c in range(1, 10):
            app.mark_cell_to_fill(1, c)
            app.mark_cell_to_fill(9, c)
        app.mark_cell_to_fill(2, 9)
        for c in range(1, 8):
            app.mark_cell_to_fill(3, c)
        app.mark_cell_to_fill(3, 9)
        app.mark_cell_to_fill(4, 1)
        app.mark_cell_to_fill(4, 7)
        app.mark_cell_to_fill(4, 9)
        app.mark_cell_to_fill(5, 1)
        app.mark_cell_to_fill(5, 3)
        app.mark_cell_to_fill(5, 4)
        app.mark_cell_to_fill(5, 5)
        app.mark_cell_to_fill(5, 7)
        app.mark_cell_to_fill(5, 9)
        app.mark_cell_to_fill(6, 1)
        app.mark_cell_to_fill(6, 3)
        app.mark_cell_to_fill(6, 7)
        app.mark_cell_to_fill(6, 9)
        app.mark_cell_to_fill(7, 1)
        app.mark_cell_to_fill(7, 3)
        app.mark_cell_to_fill(7, 4)
        app.mark_cell_to_fill(7, 5)
        app.mark_cell_to_fill(7, 6)
        app.mark_cell_to_fill(7, 7)
        app.mark_cell_to_fill(7, 9)
        app.mark_cell_to_fill(8, 1)
        app.mark_cell_to_fill(8, 9)
    app.save_environment_to_memory()

`;
