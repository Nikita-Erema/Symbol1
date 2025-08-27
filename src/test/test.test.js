import { Team } from "../main/script"
test('Team test', () => {
    let team = new Team
    const array = []
    for (let characters of team) {
        array.push(characters)
    } 
    expect(array).toEqual([{name: 'Лучник',type: 'Bowman',health: 50,level: 1,attack: 40,defence: 10},
            {name: 'мечник',type: 'swordman',health: 50,level: 1,attack: 40,defence: 10},
            {name: 'маг',type: 'mage',health: 50,level: 1,attack: 40,defence: 10}])
})