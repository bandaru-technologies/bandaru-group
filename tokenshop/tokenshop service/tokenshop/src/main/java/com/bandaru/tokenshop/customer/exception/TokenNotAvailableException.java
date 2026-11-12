package com.bandaru.tokenshop.customer.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

@ResponseStatus(HttpStatus.CONFLICT)
public class TokenNotAvailableException extends RuntimeException {

    public TokenNotAvailableException(String message) {
        super(message);
    }
}
