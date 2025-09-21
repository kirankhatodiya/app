from motor.motor_asyncio import AsyncIOMotorClient
import os
import asyncio
from datetime import datetime
from pathlib import Path
from dotenv import load_dotenv

# Load environment variables
ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

async def seed_portfolio_data():
    """Seed the database with initial portfolio data"""
    
    # Connect to MongoDB
    mongo_url = os.environ['MONGO_URL']
    client = AsyncIOMotorClient(mongo_url)
    db = client[os.environ['DB_NAME']]
    
    try:
        # Clear existing data
        await db.portfolio_info.delete_many({})
        await db.skills.delete_many({})
        await db.experience.delete_many({})
        await db.case_studies.delete_many({})
        await db.projects.delete_many({})
        
        # Seed portfolio info
        portfolio_data = {
            "hero": {
                "name": "Kiran Khatodiya",
                "title": "Software Engineer — .NET Core & C#",
                "subtitle": "I build high-performance APIs and database systems that scale.",
                "profileImage": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBzb2Z0d2FyZSUyMGVuZ2luZWVyJTIwaGVhZHNob3R8ZW58MHx8fHwxNzU4NDE5MTcxfDA&ixlib=rb-4.1.0&q=85"
            },
            "about": {
                "description": "I'm Kiran Khatodiya, a software engineer experienced in building backend systems with ASP.NET Core, Entity Framework Core, and SQL Server. I've delivered production APIs, re-engineered stored procedures for a 70% performance gain, and contributed to microservice-based projects using React and Angular. I enjoy translating business requirements into maintainable code, improving query performance, and mentoring junior developers. Currently I'm developing a CollegeERP microservice platform and welcome opportunities to build reliable backend systems for companies that value clean design and measurable results.",
                "contact": {
                    "email": "kirankhatodiya@gmail.com",
                    "phone": "+91-XXXXXXXXXX",
                    "linkedin": "https://linkedin.com/in/kiran-khatodiya"
                }
            },
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        }
        
        await db.portfolio_info.insert_one(portfolio_data)
        print("✅ Portfolio info seeded successfully")
        
        # Seed skills data
        skills_data = {
            "languages": ["C# (primary)", "Java", "Python"],
            "backend": ["ASP.NET Core Web API", "Entity Framework Core", "REST API design", "Microservice architecture"],
            "frontend": ["React.js", "AngularJS", "HTML", "CSS", "Tailwind CSS"],
            "frameworks": [".NET Core", "EF Core", "Angular"],
            "database": ["SQL Server", "Stored Procedures", "LINQ", "Git/GitHub"],
            "created_at": datetime.utcnow()
        }
        
        await db.skills.insert_one(skills_data)
        print("✅ Skills data seeded successfully")
        
        # Seed experience data
        experience_data = [
            {
                "id": "1",
                "title": "Software Engineer",
                "company": "Sensation Software Solutions Pvt. Ltd.",
                "period": "Jun 2024 – Present",
                "achievements": [
                    "Delivered production APIs with ASP.NET Core & EF Core.",
                    "Refactored & indexed SQL procedures, cutting execution time ~70%.",
                    "Designed database schema & stored procedures for Admissions, Timetable, and CoreSetup modules.",
                    "Built complex LINQ/EF queries to reduce DB round-trips.",
                    "Mentored junior developers and performed code reviews.",
                    "Partnered with frontend teams to integrate stable, testable APIs."
                ],
                "created_at": datetime.utcnow()
            }
        ]
        
        await db.experience.insert_many(experience_data)
        print("✅ Experience data seeded successfully")
        
        # Seed case studies data
        case_studies_data = [
            {
                "id": "1",
                "title": "MyConduct — HR & Task Management",
                "summary": "HR productivity & timesheet automation",
                "tech": ["AngularJS", ".NET Core", "SQL"],
                "image": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRhc2hib2FyZHxlbnwwfHx8fDE3NTg0MTkyMTZ8MA&ixlib=rb-4.1.0&q=85",
                "description": "Built productivity notifications, timesheet-bug email summaries, and leave-conflict logic. Indexed & optimized stored procedures to improve response time ~70%. Delivered feature set in 4 months, reducing manual HR follow-ups.",
                "features": [
                    "Productivity notification system",
                    "Automated timesheet bug summaries",
                    "Leave conflict detection logic",
                    "Email automation for HR workflows"
                ],
                "technicalHighlights": [
                    "70% improvement in stored procedure execution time",
                    "Custom indexing strategies for performance optimization",
                    "Complex LINQ queries for data aggregation",
                    "Real-time notification system implementation"
                ],
                "outcomes": [
                    "Reduced manual HR follow-ups by 60%",
                    "Improved system response time significantly",
                    "Enhanced user productivity tracking",
                    "Streamlined leave management process"
                ],
                "created_at": datetime.utcnow()
            },
            {
                "id": "2",
                "title": "CollegeERP — Microservice Platform",
                "summary": "College microservices & timetable automation",
                "tech": ["ReactJS", ".NET Core", "SQL"],
                "image": "https://images.unsplash.com/photo-1575388902449-6bca946ad549?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwzfHxzb2Z0d2FyZSUyMGRhc2hib2FyZHxlbnwwfHx8fDE3NTg0MTkyMTZ8MA&ixlib=rb-4.1.0&q=85",
                "description": "Built CoreSetup CRUD (Programme, Course, Subject, Batch, Building/Rooms). Developed Admission APIs and automated timetable scheduling logic. Implemented dynamic arrays for building/room creation and timetable generation.",
                "features": [
                    "CoreSetup module with full CRUD operations",
                    "Automated admission management system",
                    "Dynamic timetable generation",
                    "Building and room management system"
                ],
                "technicalHighlights": [
                    "Microservice architecture implementation",
                    "Dynamic array processing for complex scheduling",
                    "RESTful API design for frontend integration",
                    "Automated conflict resolution for timetables"
                ],
                "outcomes": [
                    "Streamlined college administration processes",
                    "Automated complex timetable scheduling",
                    "Improved data management efficiency",
                    "Scalable microservice architecture"
                ],
                "created_at": datetime.utcnow()
            }
        ]
        
        await db.case_studies.insert_many(case_studies_data)
        print("✅ Case studies data seeded successfully")
        
        # Seed projects data
        projects_data = [
            {
                "id": "1",
                "title": "MyConduct",
                "description": "HR productivity & timesheet automation",
                "tech": ["AngularJS", ".NET Core", "SQL"],
                "image": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRhc2hib2FyZHxlbnwwfHx8fDE3NTg0MTkyMTZ8MA&ixlib=rb-4.1.0&q=85",
                "created_at": datetime.utcnow()
            },
            {
                "id": "2", 
                "title": "CollegeERP",
                "description": "College microservices & timetable automation",
                "tech": ["ReactJS", ".NET Core", "SQL"],
                "image": "https://images.unsplash.com/photo-1575388902449-6bca946ad549?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwzfHxzb2Z0d2FyZSUyMGRhc2hib2FyZHxlbnwwfHx8fDE3NTg0MTkyMTZ8MA&ixlib=rb-4.1.0&q=85",
                "created_at": datetime.utcnow()
            }
        ]
        
        await db.projects.insert_many(projects_data)
        print("✅ Projects data seeded successfully")
        
        print("🎉 All data seeded successfully!")
        
    except Exception as e:
        print(f"❌ Error seeding data: {e}")
    finally:
        client.close()

if __name__ == "__main__":
    asyncio.run(seed_portfolio_data())