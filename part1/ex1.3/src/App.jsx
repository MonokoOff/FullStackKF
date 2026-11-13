import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'


const App = () => {
  const course = 'Half Stack application development'
    const part1 = {
    name: 'Fundamentals of React',
    exercises: 10
  }
  const part2 = {
    name: 'Using props to pass data',
    exercises: 7
  }
  const part3 = {
    name: 'State of a component',
    exercises: 14
  }


  const Header = (course) => {
    return(
      <>
      <h1>{course.text}</h1>
      </>
    )
  }

    const Content = (part) => {

          const Part = (SinglePart) => {
            return(
              <>
              <p>{SinglePart.name} {SinglePart.exercises}</p>
              </>
            )
          }
        return(
          <div>
            <Part name={part.name1} exercises={part.exercise1}/>
            <Part name={part.name2} exercises={part.exercise2}/>
            <Part name={part.name3} exercises={part.exercise3}/>
          </div>
        )
    }

  const Total = (total) =>{
    return(
      <>
      <p>Number of exercises {total.sum}</p>
      </>
    )
  }

  return (
    <div>
      <Header text={course}/>
      <Content name1={part1.name} exercise1={part1.exercises} name2={part2.name} exercise2={part2.exercises} name3={part3.name} exercise3={part3.exercises}/>
      <Total sum={part1.exercises + part2.exercises + part3.exercises}/>
    </div>
  )
}

export default App
