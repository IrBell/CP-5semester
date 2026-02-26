package com.astronomy.app.component;

import com.astronomy.app.model.User;
import com.astronomy.app.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private PasswordEncoder passwordEncoder;
    @Override
    public void run(String ...args) throws Exception{
        if(!userRepository.existsByUsername("admin")){
            User admin =new User("admin","admin","ADMIN");
            System.out.println("admin password before hash "+admin.getPassword());
            admin.setPassword(passwordEncoder.encode(admin.getPassword()));
            System.out.println("admin password after hash "+admin.getPassword());

            userRepository.save(admin);
            System.out.println("Admin user created.");
        }
    }
}
