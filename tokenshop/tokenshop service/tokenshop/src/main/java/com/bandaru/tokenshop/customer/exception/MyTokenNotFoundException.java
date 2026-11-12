package com.bandaru.tokenshop.customer.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

@ResponseStatus(HttpStatus.NOT_FOUND)
public class MyTokenNotFoundException extends RuntimeException {

    public MyTokenNotFoundException(String message) {
        super(message);
    }
}
