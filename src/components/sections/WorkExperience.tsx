import { styled } from 'styled-system/jsx'
import Heading from '@/components/ui/Heading'
import Timeline from '@/components/ui/timeline/Timeline'

const WorkExperience = () => {
  const items = [
    {
      company: 'Nutshell Studio',
      title: 'Analyst Programmer',
      from: '2023',
      to: '2024',
      descriptions: [
        'Developed web frontend for web3 projects with ReactJS',
        'Developed smart contract for web3 projects with Solidity and Hardhat',
        'Developed market prediction chatbot with Python and OpenAI',
        'Hand-on experience with AWS services with AWS Serverless Application Model for deployment (Lambda, DynamoDB, S3, KMS)',
        'Hand-on experience with Azure services (Functions, Bot Framework)',
      ],
    },
    {
      company: 'CinchBlock',
      title: 'Analyst Programmer (Web)',
      from: '2021',
      to: '2023',
      descriptions: [
        'Developed web frontend for web3 projects with ReactJS',
        'Developed smart contract for web3 projects with Solidity and Hardhat',
        'Developed backend for web3 projects with Node.js',
        'Hand-on experience in AWS services with AWS Serverless Application Model for deployment (Lambda, DynamoDB, S3, RDS, KMS, ECS)',
      ],
    },
    {
      company: 'APJ Software Technology (HK) Co., Ltd.',
      title: 'Solution Analyst',
      from: '2020',
      to: '2021',
      descriptions: [
        'Built a RPA robot using UiPath to perform data entry for a web application',
        'Developed an internal web application using ReactJS, Node.js and MSSQL',
        'Developed a mobile application using React Native, Java and Swift',
      ],
    },
    {
      company: 'Dash Hong Kong Limited',
      title: 'Software Engineer Intern',
      from: '2019',
      to: '2019',
      descriptions: ['Enhanced an internal web application using ReactJS and Postgresql'],
    },
  ]

  return (
    <styled.div display="flex" flexDir="column" gap={4}>
      <span>
        <Heading>Work Experience</Heading>
      </span>
      <Timeline items={items} />
    </styled.div>
  )
}

export default WorkExperience
