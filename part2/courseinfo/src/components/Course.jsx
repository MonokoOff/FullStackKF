const Course = ({course}) => {


  return(
    <>
    {course.map(courses => <div key={courses.id}> <div><h1>{courses.name}</h1></div> 
    {courses.parts.map(part => <p key={part.id}>{part.name} {part.exercises}</p>)}
    <div><h4>Total of {courses.parts.reduce((sum, part) => sum + part.exercises, 0)} exercises</h4></div></div>)}

    </>
  )
}

export default Course