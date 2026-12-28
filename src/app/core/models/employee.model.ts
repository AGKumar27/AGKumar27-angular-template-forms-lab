// ============================================================
// Angular Template Forms Lab
// Chapter 2: Reading Employee Data
// Employee Model
// ============================================================

/**
 * Supported employee gender values.
 */
export type EmployeeGender =
    | 'Male'
    | 'Female'
    | 'Other';

/**
 * Preferred method of contacting an employee.
 */
export type ContactPreference =
    | 'Email'
    | 'Phone';

/**
 * Employee departments used in our learning application.
 */
export type EmployeeDepartment =
    | 'IT'
    | 'HR'
    | 'Finance'
    | 'Operations'
    | 'Sales';

/**
 * Represents an employee record.
 *
 * This interface will be reused across:
 * - Employee list
 * - Template-driven forms
 * - Form validation
 * - Employee CRUD operations
 * - JSON Server integration
 * - Vitest unit tests
 */
export interface Employee {

    /**
     * Unique employee identifier.
     */
    id: number;

    /**
     * Employee's full name.
     */
    name: string;

    /**
     * Employee gender.
     */
    gender: EmployeeGender;

    /**
     * Optional email address.
     */
    email?: string;

    /**
     * Optional contact number.
     *
     * Stored as a string to preserve:
     * - Leading zeros
     * - Country codes
     * - Formatting
     */
    phoneNumber?: string;

    /**
     * Preferred contact method.
     */
    contactPreference: ContactPreference;

    /**
     * Date of birth.
     *
     * A Date object is suitable for our initial local examples.
     * When integrating JSON Server, we'll handle ISO date strings
     * returned by HTTP APIs.
     */
    dateOfBirth: Date;

    /**
     * Employee department.
     */
    department: EmployeeDepartment;

    /**
     * Indicates whether the employee is active.
     */
    isActive: boolean;

    /**
     * Optional employee profile image.
     */
    photoPath?: string;
}