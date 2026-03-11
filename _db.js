let games = [
    {id: '1', title: 'The Legend of Zelda: Breath of the Wild', platform: ['Nintendo Switch']},
    {id: '2', title: 'God of War', platform: ['PlayStation 4']},
    {id: '3', title: 'Red Dead Redemption 2', platform: ['PlayStation 4', 'Xbox One', 'PC']},
    {id: '4', title: 'The Witcher 3: Wild Hunt', platform: ['PlayStation 4', 'Xbox One', 'PC']},
]

let authors = [
    {id: '1', name: 'John Doe', verified: true},
    {id: '2', name: 'Jane Smith', verified: false},
    {id: '3', name: 'Alice Johnson', verified: true},
    {id: '4', name: 'Bob Brown', verified: false}
]
let reviews =[
    {id: '1', rating: 5, content: 'An amazing open-world adventure!', author_id: '1', game_id: '1'},
    {id: '2', rating: 4, content: 'A thrilling and emotional journey.', author_id: '2', game_id: '2'},
    {id: '3', rating: 5, content: 'A masterpiece of storytelling and gameplay.', author_id: '2', game_id: '3'},
    {id: '4', rating: 5, content: 'An epic fantasy adventure with a rich world.', author_id: '4', game_id: '4'}
]

export default {games, authors, reviews}


