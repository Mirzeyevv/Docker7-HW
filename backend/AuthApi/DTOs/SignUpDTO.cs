using System.ComponentModel.DataAnnotations;

namespace AuthApi.Dtos;

public class SignUpDto
{
    [Required, MaxLength(64)] public string UserName { get; set; } = default!;
    [Required, EmailAddress] public string Email { get; set; } = default!;
    [Required, MinLength(4)] public string Password { get; set; } = default!;
}