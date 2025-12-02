package com.budgetwise.budgetwise.service;

import com.budgetwise.budgetwise.entity.Budget;
import com.budgetwise.budgetwise.entity.Transaction;
import com.budgetwise.budgetwise.entity.User;
import com.budgetwise.budgetwise.repository.BudgetRepository;
import com.budgetwise.budgetwise.repository.TransactionRepository;
import com.budgetwise.budgetwise.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Month;
import java.util.List;

@Service
@Transactional
public class BudgetService {

    private final BudgetRepository budgetRepo;
    private final UserRepository userRepo;
    private final TransactionRepository txRepo;

    public BudgetService(BudgetRepository budgetRepo, UserRepository userRepo, TransactionRepository txRepo) {
        this.budgetRepo = budgetRepo;
        this.userRepo = userRepo;
        this.txRepo = txRepo;
    }

    // 🟢 When adding a new budget
    public Budget addBudget(Budget budget, String username) {
        User user = userRepo.findByUsername(username).orElseThrow();
        budget.setUser(user);

        // Set budgeted_amount from limitAmount if not already set
        if (budget.getBudgetedAmount() == 0) {
            budget.setBudgetedAmount(budget.getLimitAmount());
        }

        // Don't override spentAmount - use the value provided by the user
        System.out.println("DEBUG addBudget: Before save - spentAmount = " + budget.getSpentAmount());
        
        Budget saved = budgetRepo.save(budget);
        
        System.out.println("DEBUG addBudget: After save - spentAmount = " + saved.getSpentAmount());
        System.out.println("DEBUG addBudget: Budget ID = " + saved.getId());
        
        return saved;
    }

    // 🟢 When getting all budgets
    public List<Budget> getBudgets(String username) {
        List<Budget> budgets = budgetRepo.findByUserUsername(username);
        // Return budgets with their saved spentAmount values
        // Don't override with calculateSpent - use the stored value
        System.out.println("DEBUG getBudgets: Found " + budgets.size() + " budgets for user " + username);
        for (Budget b : budgets) {
            System.out.println("DEBUG getBudgets: Budget ID=" + b.getId() + " spentAmount=" + b.getSpentAmount());
        }
        return budgets;
    }

    // 🟢 Helper: calculate total spent
    private double calculateSpent(String category, String month, String username) {
        List<Transaction> userTx = txRepo.findByUserUsername(username);

        return userTx.stream()
                .filter(t -> "EXPENSE".equalsIgnoreCase(t.getType()))
                .filter(t -> t.getCategory().equalsIgnoreCase(category))
                .filter(t -> {
                    if (t.getDate() == null) return false;
                    String txMonth = Month.of(t.getDate().getMonthValue()).name(); // "OCTOBER"
                    return txMonth.equalsIgnoreCase(month); // matches case-insensitive
                })
                .mapToDouble(Transaction::getAmount)
                .sum();
    }

    public void deleteBudget(Long id) {
        budgetRepo.deleteById(id);
    }
}
