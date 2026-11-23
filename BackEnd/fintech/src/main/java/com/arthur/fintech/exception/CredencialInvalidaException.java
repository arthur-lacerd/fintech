package com.arthur.fintech.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

@ResponseStatus (HttpStatus.UNAUTHORIZED)
public class CredencialInvalidaException extends RuntimeException {
    
    public CredencialInvalidaException (String message){
        super(message);
    }
    
}
