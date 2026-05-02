
package com.example.demo.model;

import jakarta.persistence.*;

@Entity
@Table(name = "employees")
public class Employee {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String firstName;
    private String lastName;
    private String email;
    private String mobile;
    
    // NEW FIELDS
    private String dateOfBirth;
    private String gender;
    
    @Column(columnDefinition = "TEXT") // TEXT allows for longer addresses
    private String address;
    
    private String country;
    private String city;
    private Boolean otherCity;
    private String skills; // We will store skills as a comma-separated string (e.g., "AWS, DevOps")

    // --- GETTERS ---
    public Long getId() { return id; }
    public String getFirstName() { return firstName; }
    public String getLastName() { return lastName; }
    public String getEmail() { return email; }
    public String getMobile() { return mobile; }
    public String getDateOfBirth() { return dateOfBirth; }
    public String getGender() { return gender; }
    public String getAddress() { return address; }
    public String getCountry() { return country; }
    public String getCity() { return city; }
    public Boolean getOtherCity() { return otherCity; }
    public String getSkills() { return skills; }

    // --- SETTERS ---
    public void setId(Long id) { this.id = id; }
    public void setFirstName(String firstName) { this.firstName = firstName; }
    public void setLastName(String lastName) { this.lastName = lastName; }
    public void setEmail(String email) { this.email = email; }
    public void setMobile(String mobile) { this.mobile = mobile; }
    public void setDateOfBirth(String dateOfBirth) { this.dateOfBirth = dateOfBirth; }
    public void setGender(String gender) { this.gender = gender; }
    public void setAddress(String address) { this.address = address; }
    public void setCountry(String country) { this.country = country; }
    public void setCity(String city) { this.city = city; }
    public void setOtherCity(Boolean otherCity) { this.otherCity = otherCity; }
    public void setSkills(String skills) { this.skills = skills; }
}