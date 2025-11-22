const employees = [
  {
    "id": 1,
    "firstName": "Aarav",
    "email": "employee1@example.com",
    "password": "123",
    "taskCounts": {
      "active": 2,
      "completed": 1,
      "failed": 0,
      "newTask": 1
    },
    "tasks": [
      {
        "title": "Fix login bug",
        "description": "Resolve the login error on mobile devices",
        "date": "2025-09-25",
        "category": "Development",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      },
      {
        "title": "Update user profile page",
        "description": "Redesign the user profile page layout",
        "date": "2025-09-20",
        "category": "Design",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Write test cases",
        "description": "Add unit tests for the notification module",
        "date": "2025-09-27",
        "category": "Testing",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      }
    ]
  },
  {
    "id": 2,
    "firstName": "Vihaan",
    "email": "employee2@example.com",
    "password": "123",
    "taskCounts": {
      "active": 2,
      "completed": 1,
      "failed": 1,
      "newTask": 2
    },
    "tasks": [
      {
        "title": "Design dashboard UI",
        "description": "Create a new UI for the admin dashboard",
        "date": "2025-09-22",
        "category": "Design",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Client feedback meeting",
        "description": "Attend the feedback session with the client",
        "date": "2025-09-18",
        "category": "Meetings",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Optimize database",
        "description": "Improve query performance for analytics",
        "date": "2025-09-23",
        "category": "Development",
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true
      },
      {
        "title": "Bug triage",
        "description": "Review and assign new bugs reported by QA",
        "date": "2025-09-26",
        "category": "QA",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      }
    ]
  },
  {
    "id": 3,
    "firstName": "Ishaan",
    "email": "employee3@example.com",
    "password": "123",
    "taskCounts": {
      "active": 2,
      "completed": 2,
      "failed": 0,
      "newTask": 1
    },
    "tasks": [
      {
        "title": "Add dark mode feature",
        "description": "Implement dark mode toggle for users",
        "date": "2025-09-19",
        "category": "Development",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      },
      {
        "title": "Security audit",
        "description": "Conduct internal app security checks",
        "date": "2025-09-28",
        "category": "Security",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Database backup",
        "description": "Ensure regular backups are scheduled",
        "date": "2025-09-21",
        "category": "Ops",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Prepare release notes",
        "description": "Document features and fixes for release",
        "date": "2025-09-24",
        "category": "Documentation",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      }
    ]
  },
  {
    "id": 4,
    "firstName": "Kunal",
    "email": "employee4@example.com",
    "password": "123",
    "taskCounts": {
      "active": 2,
      "completed": 1,
      "failed": 0,
      "newTask": 1
    },
    "tasks": [
      {
        "title": "Fix crash on iOS",
        "description": "Investigate app crash on iOS 14 devices",
        "date": "2025-09-22",
        "category": "Bugfix",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      },
      {
        "title": "Write documentation",
        "description": "Document API changes for frontend team",
        "date": "2025-09-20",
        "category": "Documentation",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Team standup",
        "description": "Daily sync-up with team",
        "date": "2025-09-28",
        "category": "Meetings",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      }
    ]
  },
  {
    "id": 5,
    "firstName": "Rohan",
    "email": "employee5@example.com",
    "password": "123",
    "taskCounts": {
      "active": 3,
      "completed": 2,
      "failed": 0,
      "newTask": 2
    },
    "tasks": [
      {
        "title": "Setup CI/CD",
        "description": "Configure GitHub Actions for automatic deployment",
        "date": "2025-09-17",
        "category": "DevOps",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Run load tests",
        "description": "Test system under heavy traffic conditions",
        "date": "2025-09-23",
        "category": "Testing",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      },
      {
        "title": "Code review",
        "description": "Review PRs assigned for this sprint",
        "date": "2025-09-27",
        "category": "Development",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Monitor app performance",
        "description": "Analyze performance metrics in New Relic",
        "date": "2025-09-26",
        "category": "Monitoring",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Prepare for sprint planning",
        "description": "List items for upcoming sprint",
        "date": "2025-09-29",
        "category": "Planning",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      }
    ]
  }
]



const admin = [
  {
    "id": 1,
    "email": "admin@example.com",
    "password": "123"
  }
]




export const setLocalStorage = () => {
  localStorage.setItem('employees', JSON.stringify(employees))
  localStorage.setItem('admin', JSON.stringify(admin))
}

export const getLocalStorage = () => {
  const employees = JSON.parse(localStorage.getItem('employees'));
  const admin = JSON.parse(localStorage.getItem('admin'))
  return { employees, admin }
}
