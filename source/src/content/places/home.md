---
name: "Home"
area: "City centre"
order: 1
status: open
position: [-41, 9]
turn: -16
tour: true
summary: "Who I am now."
search: "Step inside Sahan Pramuditha's 3D home: photos, music, a favourite book, coffee first, and the real night sky over Sri Lanka."
rooms:
  - id: living-room
    name: "Living room"
    text: "People, pictures and favourite things."
  - id: kitchen
    name: "Kitchen"
    text: "Coffee first. Everything else can wait."
  - id: my-room
    name: "My room"
    text: "The quiet end of the day, usually later at night than planned."
  - id: terrace
    name: "Terrace"
    text: "The best place to stop for a while and look at the city."
# Photos live in src/photos and are named after their frame, such as wall-1.jpg.
# A frame without a photo keeps its drawing.
pictures:
  - { id: wall-1, thing: photo, alt: "Portrait of Sahan in a dark jacket", caption: "“Dress for the life you are working towards.”" }
  - { id: wall-6, thing: photo, alt: "Sahan Pramuditha in a university shirt, standing among tea bushes", caption: "“Slow down. The best views never rush you.”" }
  - { id: fridge, thing: fridge, alt: "Sahan Pramuditha sitting under a tree on a sunny day", caption: "“Some days, doing nothing is the plan.”" }
  - { id: poster, thing: poster, alt: "Sahan Pramuditha in front of misty mountains, with the words: Know me before you judge me", caption: "My mindset, my ambitions and how I look at life, all in one line." }
things:
  - { id: letterbox, label: "Write to me", form: round, view: letter, text: "Drop a letter in the box. I read every one.", href: "mailto:hello@sahanpramuditha.com" }
  - { id: computer, room: my-room, label: "Computer", form: desk, view: computer, text: "My own computer, after work: photos, music and a small game." }
  - { id: notes, room: my-room, label: "Notice board", form: board, text: "One note has been here longest: protect the people I love." }
  - { id: poster, room: my-room, label: "Poster", form: frame, view: photos, text: "Know me before you judge me. It reminds me of my mindset, my ambitions and how I look at life." }
  - { id: shelf, room: my-room, label: "Shelf", form: tall, text: "The prototype of my aircraft carrier, one of the first things I made that I'm proud of." }
  - { id: window, room: my-room, label: "Window", form: frame, text: "The light outside follows the real time in Sri Lanka, until you change it here." }
  - { id: photo, room: living-room, label: "Photos", form: frame, view: photos, text: "The people and places that make this home." }
  - { id: books, room: living-room, label: "Books", form: tall, text: "The Last Theorem by Arthur C. Clarke and Frederik Pohl." }
  - { id: radio, room: living-room, label: "Radio", form: round, text: "It plays a slow tune of its own. My real playlist is on the computer upstairs." }
  - { id: model, room: living-room, label: "Model house", form: round, text: "This house began as a building site on my under construction page. Now it is finished, and I have moved in." }
  - { id: lamp, room: living-room, label: "Lamp", form: tall, text: "It comes on by itself when it gets dark in Sri Lanka." }
  - { id: kettle, room: kitchen, label: "Kettle", form: round, text: "For coffee. I'm a coffee lover, and it's coffee over tea, anytime." }
  - { id: fridge, room: kitchen, label: "Fridge notes", form: machine, text: "What you give is what you gain." }
  - { id: table, room: kitchen, label: "Dinner table", form: desk, text: "My favourite meals start with rice." }
  - { id: telescope, room: terrace, label: "Telescope", form: tall, view: sky, text: "The real sky over Sri Lanka, day and night." }
  - { id: tea, room: terrace, label: "Table for friends", form: round, text: "My friends are always invited. Good company, meaningful conversations and plenty of laughter." }
---

I'm Sahan, and this is where I live. Coffee is on, and friends are always invited.
