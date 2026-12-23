package com.wipro.lab.student.dto;

import com.wipro.lab.student.model.Address;

public record StudentRequest(String studentName, String email, double marks,
                             String department, Address address) {
}
