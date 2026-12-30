---
name: "Lab"
area: "Lab side"
order: 5
status: open
position: [49.5, 0]
turn: -8
tour: true
summary: "Everything I have built, in one place."
search: "Walk through a 3D lab where every project by Sahan Pramuditha is a working machine: E Store ERP, Oracle, SiteLens, StudyOS, iPoint, CipherOne and more."
rooms:
  - id: main
    name: "Main floor"
    text: "The projects I'd show you first. Click one to start it."
  - id: tests
    name: "Test room"
    text: "Security, networks and one ship in a tank."
  - id: bench
    name: "Workbench"
    text: "More things I've made, and a free bench for the next one."
# `project` takes the name, the line, the pictures and the links from src/work.ts. `at` says where else in the city it lives.
things:
  - { id: istore, room: main, label: "E Store ERP", form: machine, project: istore }
  - { id: oracle, room: main, label: "Oracle", form: machine, project: oracle }
  - { id: sitelens, room: main, label: "SiteLens", form: machine, project: sitelens }
  - { id: studyos, room: main, label: "StudyOS", form: machine, project: studyos }
  - { id: ipoint, room: main, label: "iPoint", form: machine, project: ipoint }
  - { id: cipherone, room: tests, label: "CipherOne", form: machine, project: cipherone }
  - { id: nexis, room: tests, label: "Nexis", form: machine, project: nexis }
  - { id: syslens, room: tests, label: "SysLens", form: machine, project: syslens }
  - { id: pynetscope, room: tests, label: "pyNetScope", form: machine, project: pynetscope }
  - { id: armageddon, room: tests, label: "Armageddon", form: machine, project: armageddon, at: harbour }
  - { id: familytree, room: bench, label: "FamilyTree", form: machine, project: familytree }
  - { id: scenic, room: bench, label: "Scenic", form: machine, project: scenic }
  - { id: internshipos, room: bench, label: "InternshipOS", form: machine, project: internshipos }
  - { id: city, room: bench, label: "This city", form: machine, project: city }
  - { id: now, room: bench, label: "On the bench now", form: board, view: screen, text: "What I changed last, straight from GitHub." }
  - { id: first, room: bench, label: "Where it began", form: machine, text: "sahanpramuditha.me, my first home online, and one of the first things I made that I'm proud of.", links: [{ label: "Visit it", href: "https://www.sahanpramuditha.me/" }] }
  - { id: next, room: bench, label: "Next experiment", form: desk, text: "Nothing here yet. This bench is for whatever I build next.", links: [{ label: "Tell me an idea", href: "mailto:hello@sahanpramuditha.com" }] }
---

Each machine is one of my projects. Go in, and switch one on to see what it does.
