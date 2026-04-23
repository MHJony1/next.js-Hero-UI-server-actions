// import {CircleDollar} from "@gravity-ui/icons";
import { Card } from '@heroui/react';
import Link from "next/link";
import React from 'react';

const TasksCard = ({task}) => {
  const {title, description, status, priority, due_date, created_at} = task;
  return (
    <div>
       <Card variant='primary' className="w-100 border-2 border-white">
      
      <Card.Header>
        <Card.Title>{title}</Card.Title>
        <Card.Description>
          {description}
        </Card.Description>
      </Card.Header>
      <Card.Footer>
        <Link
          aria-label="Go to Acme Creator Hub (opens in new tab)"
          href="https://heroui.com"
          rel="noopener noreferrer"
          target="_blank"
        >
          Creator Hub
          {/* <Link.Icon aria-hidden="true" /> */}
        </Link>
      </Card.Footer>
    </Card>
    </div>
  );
};

export default TasksCard;