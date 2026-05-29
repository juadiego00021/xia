package com.mx.xia.product.management;

import java.util.concurrent.TimeUnit;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.context.ApplicationListener;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.event.ContextClosedEvent;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;


@SpringBootApplication
@ComponentScan("com.mx.xia")
@EnableJpaRepositories("com.mx.xia.repository")
@EntityScan( basePackages = {"com.mx.xia.entity"})
public class ProductManagementApplication {

	public static void main(String[] args) {
//		SpringApplication.run(ProductManagementApplication.class, args);
		SpringApplication application = new SpringApplication(ProductManagementApplication.class);
		application.addListeners((ApplicationListener<ContextClosedEvent>) event -> {
            System.out.println("Shutdown process initiated...");
            try {
                Thread.sleep(TimeUnit.MINUTES.toMillis(5));
            } catch (InterruptedException e) {
            	System.out.println("Exception is thrown during the ContextClosedEvent" + e);
            }
            System.out.println("Graceful Shutdown is processed successfully");
        });
        application.run(args);
	}

}

