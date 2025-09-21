#!/usr/bin/env python3
"""
Backend API Testing Suite for Portfolio Website
Tests all API endpoints to ensure they are working correctly.
"""

import requests
import json
import os
from datetime import datetime

# Get the backend URL from environment
BACKEND_URL = "https://kiran-portfolio.preview.emergentagent.com/api"

class PortfolioAPITester:
    def __init__(self):
        self.base_url = BACKEND_URL
        self.test_results = []
        self.failed_tests = []
        
    def log_test(self, test_name, success, details="", response_data=None):
        """Log test results"""
        result = {
            "test": test_name,
            "success": success,
            "details": details,
            "timestamp": datetime.now().isoformat(),
            "response_data": response_data
        }
        self.test_results.append(result)
        if not success:
            self.failed_tests.append(result)
        
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status} {test_name}")
        if details:
            print(f"    Details: {details}")
        if not success and response_data:
            print(f"    Response: {response_data}")
        print()

    def test_root_endpoint(self):
        """Test GET /api/ - Root endpoint should return success message"""
        try:
            response = requests.get(f"{self.base_url}/", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                if "message" in data and "Portfolio API" in data["message"]:
                    self.log_test("Root Endpoint", True, f"Status: {response.status_code}, Message: {data['message']}")
                    return True
                else:
                    self.log_test("Root Endpoint", False, f"Unexpected response format", data)
                    return False
            else:
                self.log_test("Root Endpoint", False, f"Status: {response.status_code}", response.text)
                return False
                
        except Exception as e:
            self.log_test("Root Endpoint", False, f"Request failed: {str(e)}")
            return False

    def test_portfolio_endpoint(self):
        """Test GET /api/portfolio - Should return hero and about information"""
        try:
            response = requests.get(f"{self.base_url}/portfolio", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                
                # Check required structure
                required_fields = ["hero", "about"]
                hero_fields = ["name", "title", "subtitle", "profileImage"]
                about_fields = ["description", "contact"]
                contact_fields = ["email", "phone", "linkedin"]
                
                missing_fields = []
                
                for field in required_fields:
                    if field not in data:
                        missing_fields.append(field)
                
                if "hero" in data:
                    for field in hero_fields:
                        if field not in data["hero"]:
                            missing_fields.append(f"hero.{field}")
                
                if "about" in data:
                    for field in about_fields:
                        if field not in data["about"]:
                            missing_fields.append(f"about.{field}")
                    
                    if "contact" in data["about"]:
                        for field in contact_fields:
                            if field not in data["about"]["contact"]:
                                missing_fields.append(f"about.contact.{field}")
                
                if not missing_fields:
                    self.log_test("Portfolio Endpoint", True, f"All required fields present. Name: {data['hero']['name']}")
                    return True
                else:
                    self.log_test("Portfolio Endpoint", False, f"Missing fields: {missing_fields}", data)
                    return False
            else:
                self.log_test("Portfolio Endpoint", False, f"Status: {response.status_code}", response.text)
                return False
                
        except Exception as e:
            self.log_test("Portfolio Endpoint", False, f"Request failed: {str(e)}")
            return False

    def test_skills_endpoint(self):
        """Test GET /api/skills - Should return categorized technical skills"""
        try:
            response = requests.get(f"{self.base_url}/skills", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                
                # Check required skill categories
                required_categories = ["languages", "backend", "frontend", "frameworks", "database"]
                missing_categories = []
                
                for category in required_categories:
                    if category not in data:
                        missing_categories.append(category)
                    elif not isinstance(data[category], list):
                        missing_categories.append(f"{category} (not a list)")
                
                if not missing_categories:
                    total_skills = sum(len(data[cat]) for cat in required_categories if cat in data)
                    self.log_test("Skills Endpoint", True, f"All skill categories present. Total skills: {total_skills}")
                    return True
                else:
                    self.log_test("Skills Endpoint", False, f"Missing/invalid categories: {missing_categories}", data)
                    return False
            else:
                self.log_test("Skills Endpoint", False, f"Status: {response.status_code}", response.text)
                return False
                
        except Exception as e:
            self.log_test("Skills Endpoint", False, f"Request failed: {str(e)}")
            return False

    def test_experience_endpoint(self):
        """Test GET /api/experience - Should return professional experience data"""
        try:
            response = requests.get(f"{self.base_url}/experience", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                
                if isinstance(data, list) and len(data) > 0:
                    # Check structure of first experience entry
                    required_fields = ["id", "title", "company", "period", "achievements"]
                    first_exp = data[0]
                    missing_fields = []
                    
                    for field in required_fields:
                        if field not in first_exp:
                            missing_fields.append(field)
                    
                    if "achievements" in first_exp and not isinstance(first_exp["achievements"], list):
                        missing_fields.append("achievements (not a list)")
                    
                    if not missing_fields:
                        self.log_test("Experience Endpoint", True, f"Experience data valid. Entries: {len(data)}, Company: {first_exp['company']}")
                        return True
                    else:
                        self.log_test("Experience Endpoint", False, f"Missing fields in experience: {missing_fields}", data)
                        return False
                else:
                    self.log_test("Experience Endpoint", False, "No experience data returned or invalid format", data)
                    return False
            else:
                self.log_test("Experience Endpoint", False, f"Status: {response.status_code}", response.text)
                return False
                
        except Exception as e:
            self.log_test("Experience Endpoint", False, f"Request failed: {str(e)}")
            return False

    def test_case_studies_endpoint(self):
        """Test GET /api/case-studies - Should return detailed case study information"""
        try:
            response = requests.get(f"{self.base_url}/case-studies", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                
                if isinstance(data, list) and len(data) > 0:
                    # Check structure of first case study
                    required_fields = ["id", "title", "summary", "tech", "image", "description", "features", "technicalHighlights", "outcomes"]
                    first_case_study = data[0]
                    missing_fields = []
                    
                    for field in required_fields:
                        if field not in first_case_study:
                            missing_fields.append(field)
                    
                    # Check that list fields are actually lists
                    list_fields = ["tech", "features", "technicalHighlights", "outcomes"]
                    for field in list_fields:
                        if field in first_case_study and not isinstance(first_case_study[field], list):
                            missing_fields.append(f"{field} (not a list)")
                    
                    if not missing_fields:
                        self.log_test("Case Studies Endpoint", True, f"Case studies valid. Count: {len(data)}, First title: {first_case_study['title']}")
                        return True
                    else:
                        self.log_test("Case Studies Endpoint", False, f"Missing fields in case study: {missing_fields}", data)
                        return False
                else:
                    self.log_test("Case Studies Endpoint", False, "No case studies returned or invalid format", data)
                    return False
            else:
                self.log_test("Case Studies Endpoint", False, f"Status: {response.status_code}", response.text)
                return False
                
        except Exception as e:
            self.log_test("Case Studies Endpoint", False, f"Request failed: {str(e)}")
            return False

    def test_projects_endpoint(self):
        """Test GET /api/projects - Should return project cards for grid display"""
        try:
            response = requests.get(f"{self.base_url}/projects", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                
                if isinstance(data, list) and len(data) > 0:
                    # Check structure of first project
                    required_fields = ["id", "title", "description", "tech", "image"]
                    first_project = data[0]
                    missing_fields = []
                    
                    for field in required_fields:
                        if field not in first_project:
                            missing_fields.append(field)
                    
                    if "tech" in first_project and not isinstance(first_project["tech"], list):
                        missing_fields.append("tech (not a list)")
                    
                    if not missing_fields:
                        self.log_test("Projects Endpoint", True, f"Projects valid. Count: {len(data)}, First title: {first_project['title']}")
                        return True
                    else:
                        self.log_test("Projects Endpoint", False, f"Missing fields in project: {missing_fields}", data)
                        return False
                else:
                    self.log_test("Projects Endpoint", False, "No projects returned or invalid format", data)
                    return False
            else:
                self.log_test("Projects Endpoint", False, f"Status: {response.status_code}", response.text)
                return False
                
        except Exception as e:
            self.log_test("Projects Endpoint", False, f"Request failed: {str(e)}")
            return False

    def test_contact_endpoint(self):
        """Test POST /api/contact - Should accept and save contact form submissions"""
        try:
            # Test data for contact form
            contact_data = {
                "name": "Kiran Test User",
                "email": "kiran.test@example.com",
                "message": "This is a test message from the automated testing suite. Please ignore this message."
            }
            
            response = requests.post(
                f"{self.base_url}/contact",
                json=contact_data,
                headers={"Content-Type": "application/json"},
                timeout=10
            )
            
            if response.status_code == 200:
                data = response.json()
                
                # Check response structure
                required_fields = ["success", "message", "id"]
                missing_fields = []
                
                for field in required_fields:
                    if field not in data:
                        missing_fields.append(field)
                
                if not missing_fields and data.get("success") == True:
                    self.log_test("Contact Endpoint", True, f"Contact form submission successful. ID: {data.get('id')}")
                    return True
                else:
                    self.log_test("Contact Endpoint", False, f"Invalid response structure or success=False. Missing: {missing_fields}", data)
                    return False
            else:
                self.log_test("Contact Endpoint", False, f"Status: {response.status_code}", response.text)
                return False
                
        except Exception as e:
            self.log_test("Contact Endpoint", False, f"Request failed: {str(e)}")
            return False

    def test_resume_download_endpoint(self):
        """Test GET /api/resume/download - Should return resume download information"""
        try:
            response = requests.get(f"{self.base_url}/resume/download", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                
                # Check that response contains resume information
                if "message" in data or "resume_url" in data:
                    self.log_test("Resume Download Endpoint", True, f"Resume endpoint accessible. Response: {data}")
                    return True
                else:
                    self.log_test("Resume Download Endpoint", False, "No resume information in response", data)
                    return False
            else:
                self.log_test("Resume Download Endpoint", False, f"Status: {response.status_code}", response.text)
                return False
                
        except Exception as e:
            self.log_test("Resume Download Endpoint", False, f"Request failed: {str(e)}")
            return False

    def run_all_tests(self):
        """Run all API endpoint tests"""
        print("=" * 60)
        print("PORTFOLIO WEBSITE BACKEND API TESTING")
        print("=" * 60)
        print(f"Testing backend URL: {self.base_url}")
        print()
        
        # Run all tests
        tests = [
            self.test_root_endpoint,
            self.test_portfolio_endpoint,
            self.test_skills_endpoint,
            self.test_experience_endpoint,
            self.test_case_studies_endpoint,
            self.test_projects_endpoint,
            self.test_contact_endpoint,
            self.test_resume_download_endpoint
        ]
        
        passed = 0
        total = len(tests)
        
        for test in tests:
            if test():
                passed += 1
        
        print("=" * 60)
        print("TEST SUMMARY")
        print("=" * 60)
        print(f"Total Tests: {total}")
        print(f"Passed: {passed}")
        print(f"Failed: {total - passed}")
        print(f"Success Rate: {(passed/total)*100:.1f}%")
        
        if self.failed_tests:
            print("\nFAILED TESTS:")
            for failed in self.failed_tests:
                print(f"❌ {failed['test']}: {failed['details']}")
        
        print("=" * 60)
        
        return passed == total

if __name__ == "__main__":
    tester = PortfolioAPITester()
    success = tester.run_all_tests()
    
    if success:
        print("🎉 All tests passed! Backend API is working correctly.")
        exit(0)
    else:
        print("⚠️  Some tests failed. Check the details above.")
        exit(1)