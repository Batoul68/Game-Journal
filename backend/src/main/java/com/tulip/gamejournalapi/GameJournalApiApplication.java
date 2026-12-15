package com.tulip.gamejournalapi;

import jakarta.servlet.MultipartConfigElement;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class GameJournalApiApplication {

    @Bean
    CommandLineRunner checkUploadLimits(MultipartConfigElement config) {
        return args -> {
            System.out.println("Max file size: " + config.getMaxFileSize());
            System.out.println("Max request size: " + config.getMaxRequestSize());
        };
    }

    public static void main(String[] args) {

        SpringApplication.run(GameJournalApiApplication.class, args);
    }
}
