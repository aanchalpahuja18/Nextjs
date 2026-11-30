import React from 'react'

const ProjectDetails = async ({params}: {params: {all: string[]}}) => {
    const {all} = await params;
    console.log("------------", all);
  return (
    <div>
        <h1>Projects {all}</h1> <br />
        All Routes: {
            all.map((el) => {
                return (
                    <li key={el}>{el}</li>
                )
            })
        }
    </div>
  )
}

export default ProjectDetails
