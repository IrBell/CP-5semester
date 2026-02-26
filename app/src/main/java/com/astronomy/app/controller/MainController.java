package com.astronomy.app.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class MainController {
    @GetMapping("/")
    public String home(){
        return "redirect:/api/objects";
    }

    //@GetMapping("/test")
    public String test(){
        return "Test page";
    }
}
