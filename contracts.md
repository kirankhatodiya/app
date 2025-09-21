# Kiran Khatodiya Portfolio - API Contracts & Integration Guide

## Overview
This document defines the API contracts and integration strategy for converting the frontend portfolio from mock data to a fully functional backend-powered application.

## Current Mock Data Structure

### 1. Portfolio Data (`/frontend/src/data/mock.js`)
The frontend currently uses static mock data for:
- Hero section content
- About section and contact information  
- Technical skills categorization
- Professional experience details
- Case studies with detailed project information
- Project cards for grid display

## Backend API Endpoints to Implement

### 1. Portfolio Information API
```
GET /api/portfolio
```
**Purpose**: Retrieve complete portfolio data including hero, about, and contact information
**Response Structure**:
```json
{
  "hero": {
    "name": "string",
    "title": "string", 
    "subtitle": "string",
    "profileImage": "string (URL)"
  },
  "about": {
    "description": "string",
    "contact": {
      "email": "string",
      "phone": "string", 
      "linkedin": "string"
    }
  }
}
```

### 2. Technical Skills API
```
GET /api/skills
```
**Purpose**: Retrieve categorized technical skills
**Response Structure**:
```json
{
  "languages": ["string"],
  "backend": ["string"],
  "frontend": ["string"], 
  "frameworks": ["string"],
  "database": ["string"]
}
```

### 3. Experience API
```
GET /api/experience
```
**Purpose**: Retrieve professional experience information
**Response Structure**:
```json
[
  {
    "id": "number",
    "title": "string",
    "company": "string",
    "period": "string",
    "achievements": ["string"]
  }
]
```

### 4. Case Studies API
```
GET /api/case-studies
```
**Purpose**: Retrieve detailed case study information
**Response Structure**:
```json
[
  {
    "id": "number",
    "title": "string",
    "summary": "string",
    "tech": ["string"],
    "image": "string (URL)",
    "description": "string",
    "features": ["string"],
    "technicalHighlights": ["string"],
    "outcomes": ["string"]
  }
]
```

### 5. Projects API
```
GET /api/projects
```
**Purpose**: Retrieve project cards for grid display
**Response Structure**:
```json
[
  {
    "id": "number",
    "title": "string",
    "description": "string",
    "tech": ["string"],
    "image": "string (URL)"
  }
]
```

### 6. Contact Form API
```
POST /api/contact
```
**Purpose**: Handle contact form submissions
**Request Body**:
```json
{
  "name": "string",
  "email": "string", 
  "message": "string"
}
```
**Response**:
```json
{
  "success": true,
  "message": "Message sent successfully"
}
```

### 7. Resume Download API
```
GET /api/resume/download
```
**Purpose**: Serve the resume PDF file for download
**Response**: PDF file stream with appropriate headers

## Database Schema

### Collections/Tables to Create:

1. **portfolio_info** - Basic portfolio information
2. **skills** - Technical skills categorized by type
3. **experience** - Professional experience entries
4. **case_studies** - Detailed project case studies
5. **projects** - Project cards for grid display
6. **contact_messages** - Form submissions storage

## Frontend Integration Changes Required

### Files to Update:
1. **Hero.jsx** - Replace mock data with API call to `/api/portfolio`
2. **About.jsx** - Use portfolio API data for about section
3. **TechnicalSkills.jsx** - Fetch from `/api/skills`
4. **Experience.jsx** - Fetch from `/api/experience` 
5. **CaseStudies.jsx** - Fetch from `/api/case-studies` and `/api/projects`
6. **Contact.jsx** - Implement form submission to `/api/contact`

### Integration Strategy:
1. Create API service layer (`/frontend/src/services/api.js`)
2. Implement loading states for all data fetching
3. Add error handling for failed API requests
4. Replace mock data imports with API calls
5. Implement resume download functionality

## Error Handling Strategy

### Frontend:
- Loading spinners during API calls
- Error messages for failed requests
- Fallback to cached data when possible
- Toast notifications for form submissions

### Backend:
- Proper HTTP status codes
- Consistent error response format
- Input validation for all endpoints
- Database connection error handling

## File Upload Configuration

### Resume Management:
- Store resume PDF in `/backend/static/files/`
- Serve via dedicated download endpoint
- Support resume updates via admin interface (future enhancement)

## Security Considerations

1. **Contact Form**: Input validation and sanitization
2. **CORS**: Properly configured for frontend domain
3. **Rate Limiting**: Prevent spam on contact form
4. **File Serving**: Secure file download with proper headers

## Testing Requirements

### Backend Testing:
- Unit tests for all API endpoints
- Database integration tests
- File download functionality tests

### Frontend Testing:
- API integration tests
- Form submission tests
- Error state handling tests

## Deployment Notes

1. **Environment Variables**: Update .env files for production URLs
2. **Static Files**: Ensure resume PDF is included in deployment
3. **Database**: Seed with initial portfolio data
4. **CORS**: Configure for production frontend domain

This contract ensures seamless integration between the mock frontend and the backend implementation while maintaining the existing design and functionality.