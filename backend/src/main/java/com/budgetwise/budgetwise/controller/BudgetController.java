package com.budgetwise.budgetwise.controller;

import com.budgetwise.budgetwise.entity.Budget;
import com.budgetwise.budgetwise.service.BudgetService;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.core.Authentication;
import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/budgets")
public class BudgetController {
    private final BudgetService service;

    public BudgetController(BudgetService service) {
        this.service = service;
    }

    @PostMapping
    public Budget add(@RequestBody Budget budget, Authentication auth) {
        if (auth == null || auth.getName() == null) {
            throw new RuntimeException("Authentication required to add budget");
        }
        
        System.out.println("DEBUG Controller: Received budget with spentAmount = " + budget.getSpentAmount());
        
        // Validate and set default values for NOT NULL columns
        if (budget.getCategory() == null || budget.getCategory().trim().isEmpty()) {
            budget.setCategory("General");
        }
        if (budget.getMonth() == null || budget.getMonth().trim().isEmpty()) {
            budget.setMonth("January");
        }
        if (budget.getYear() <= 0) {
            budget.setYear(java.time.Year.now().getValue());
        }
        if (budget.getBudgetedAmount() <= 0) {
            budget.setBudgetedAmount(1000.0);
        }
        if (budget.getLimitAmount() <= 0) {
            budget.setLimitAmount(1000.0);
        }
        // Important: DO NOT reset spentAmount to 0 if it has a value!
        // Only set it to 0 if it's negative
        if (budget.getSpentAmount() < 0) {
            budget.setSpentAmount(0.0);
        }
        
        System.out.println("DEBUG Controller: After validation spentAmount = " + budget.getSpentAmount());
        
        return service.addBudget(budget, auth.getName());
    }

    @GetMapping
    public List<Budget> all(Authentication auth) {
        if (auth == null || auth.getName() == null) {
            throw new RuntimeException("Authentication required to get budgets");
        }
        return service.getBudgets(auth.getName());
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.deleteBudget(id);
    }
}
