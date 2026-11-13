import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'


const App = () => {
  const course = 'Half Stack application development'
  const part1 = 'Fundamentals of React'
  const exercises1 = 10
  const part2 = 'Using props to pass data'
  const exercises2 = 7
  const part3 = 'State of a component'
  const exercises3 = 14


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
      <Content name1={part1} exercise1={exercises1} name2={part2} exercise2={exercises2} name3={part3} exercise3={exercises3}/>
      <Total sum={exercises1 + exercises2 +exercises3}/>
    </div>
  )
}

export default App
