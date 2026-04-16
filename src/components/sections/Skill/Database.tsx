import { styled } from 'styled-system/jsx'
import LogoBadge from '@/components/ui/badge/LogoBadge'
import Card from '@/components/ui/Card'
import { SiPostgresql, SiMysql } from 'react-icons/si'
import { DiMsqlServer } from 'react-icons/di'
import DynamoDbIcon from '@/assets/dynamodb.svg'

const Database = () => {
  return (
    <Card id="skill-database" title="Database">
      <styled.div display="flex" gap={2} flexWrap="wrap">
        <LogoBadge>
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <styled.img alt="DynamoDB" src={DynamoDbIcon} w="3rem" h="3rem" />
            DynamoDB
          </styled.div>
        </LogoBadge>
        <LogoBadge>
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <SiPostgresql size="3rem" color="#4169E1" />
            PostgreSQL
          </styled.div>
        </LogoBadge>
        <LogoBadge>
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <SiMysql size="3rem" color="#4479A1" />
            MySQL
          </styled.div>
        </LogoBadge>
        <LogoBadge>
          <styled.div display="flex" flexDir="column" alignItems="center" gap={2}>
            <DiMsqlServer size="3rem" />
            MSSQL
          </styled.div>
        </LogoBadge>
      </styled.div>
    </Card>
  )
}

export default Database
