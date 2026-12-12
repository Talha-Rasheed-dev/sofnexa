<?php

namespace Tests\Unit;

use PHPUnit\Framework\TestCase;

class HelpersTest extends TestCase
{
    public function test_intl_phone(): void
    {
        $this->assertSame("+923203689973", intl_phone("0320 3689973"));
        $this->assertSame("+923094003368", intl_phone("+92 309 4003368"));
        $this->assertSame("", intl_phone(null));
    }
}
