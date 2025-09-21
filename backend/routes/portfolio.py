from fastapi import APIRouter, HTTPException, Depends
from motor.motor_asyncio import AsyncIOMotorDatabase
from typing import List
import os
from ..models.portfolio import (
    Portfolio, Skills, Experience, CaseStudy, Project, 
    ContactMessage, ContactMessageCreate
)
from ..database import get_database

router = APIRouter()

@router.get("/portfolio")
async def get_portfolio(db: AsyncIOMotorDatabase = Depends(get_database)):
    """Get complete portfolio information including hero and about sections"""
    try:
        portfolio_data = await db.portfolio_info.find_one({})
        if not portfolio_data:
            # Return default data if no portfolio found in database
            return {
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
                }
            }
        
        # Remove MongoDB _id from response
        portfolio_data.pop('_id', None)
        return portfolio_data
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching portfolio data: {str(e)}")

@router.get("/skills")
async def get_skills(db: AsyncIOMotorDatabase = Depends(get_database)):
    """Get categorized technical skills"""
    try:
        skills_data = await db.skills.find_one({})
        if not skills_data:
            # Return default skills if none found in database
            return {
                "languages": ["C# (primary)", "Java", "Python"],
                "backend": ["ASP.NET Core Web API", "Entity Framework Core", "REST API design", "Microservice architecture"],
                "frontend": ["React.js", "AngularJS", "HTML", "CSS", "Tailwind CSS"],
                "frameworks": [".NET Core", "EF Core", "Angular"],
                "database": ["SQL Server", "Stored Procedures", "LINQ", "Git/GitHub"]
            }
            
        # Remove MongoDB _id from response
        skills_data.pop('_id', None)
        return skills_data
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching skills data: {str(e)}")

@router.get("/experience")
async def get_experience(db: AsyncIOMotorDatabase = Depends(get_database)):
    """Get professional experience information"""
    try:
        experience_data = await db.experience.find().to_list(1000)
        if not experience_data:
            # Return default experience if none found in database
            return [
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
                    ]
                }
            ]
            
        # Remove MongoDB _id from all experience entries
        for exp in experience_data:
            exp.pop('_id', None)
        return experience_data
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching experience data: {str(e)}")

@router.get("/case-studies")
async def get_case_studies(db: AsyncIOMotorDatabase = Depends(get_database)):
    """Get detailed case study information"""
    try:
        case_studies_data = await db.case_studies.find().to_list(1000)
        if not case_studies_data:
            # Return default case studies if none found in database
            return [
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
                    ]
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
                    ]
                }
            ]
            
        # Remove MongoDB _id from all case studies
        for case_study in case_studies_data:
            case_study.pop('_id', None)
        return case_studies_data
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching case studies data: {str(e)}")

@router.get("/projects")
async def get_projects(db: AsyncIOMotorDatabase = Depends(get_database)):
    """Get project cards for grid display"""
    try:
        projects_data = await db.projects.find().to_list(1000)
        if not projects_data:
            # Return default projects if none found in database
            return [
                {
                    "id": "1",
                    "title": "MyConduct",
                    "description": "HR productivity & timesheet automation",
                    "tech": ["AngularJS", ".NET Core", "SQL"],
                    "image": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRhc2hib2FyZHxlbnwwfHx8fDE3NTg0MTkyMTZ8MA&ixlib=rb-4.1.0&q=85"
                },
                {
                    "id": "2", 
                    "title": "CollegeERP",
                    "description": "College microservices & timetable automation",
                    "tech": ["ReactJS", ".NET Core", "SQL"],
                    "image": "https://images.unsplash.com/photo-1575388902449-6bca946ad549?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwzfHxzb2Z0d2FyZSUyMGRhc2hib2FyZHxlbnwwfHx8fDE3NTg0MTkyMTZ8MA&ixlib=rb-4.1.0&q=85"
                }
            ]
            
        # Remove MongoDB _id from all projects
        for project in projects_data:
            project.pop('_id', None)
        return projects_data
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching projects data: {str(e)}")

@router.post("/contact")
async def create_contact_message(
    message: ContactMessageCreate,
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Handle contact form submissions"""
    try:
        contact_message = ContactMessage(**message.dict())
        message_dict = contact_message.dict()
        
        result = await db.contact_messages.insert_one(message_dict)
        
        if result.inserted_id:
            return {
                "success": True,
                "message": "Message sent successfully",
                "id": contact_message.id
            }
        else:
            raise HTTPException(status_code=500, detail="Failed to save message")
            
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error saving contact message: {str(e)}")

@router.get("/resume/download")
async def download_resume():
    """Serve the resume PDF file for download"""
    try:
        # For now, return a message indicating the resume functionality
        # In a real implementation, you would serve the actual PDF file
        return {
            "message": "Resume download functionality",
            "note": "This would serve the actual PDF file in production",
            "resume_url": "https://customer-assets.emergentagent.com/job_2911f156-cebc-4abc-98bf-531e1f4c0488/artifacts/1163fn0u_Kiran-1.pdf"
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error downloading resume: {str(e)}")