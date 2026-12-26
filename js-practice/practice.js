const course = [
    {
        id: 1,
        title: "React",
        mintutes: 30,
        status: "Done"
    },

    {
        id: 2,
        title: "JavaScript",
        mintutes: 20,
        status: "In Progress"
    },
    {
        id: 3,
        title: "HTML",
        mintutes: 10,
        status: "Not Started"
    }
]

// const title = course.map(item => item.title)
// console.log(title)

// const status = course.filter(item => item.status === "Done")
// console.log(status)

// const finditem = course.find(item => item.id === 3)
// console.log(finditem)

const updateCourse = course.map(item => {
    if(item.status === "Done"){
        return {...item, price: 50000}
    }
    return item
})
console.log(updateCourse)
console.log(course)